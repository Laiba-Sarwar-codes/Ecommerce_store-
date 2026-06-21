const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// ── GET /products  — listing page (unchanged) ──────────────
router.get("/", async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = 8;
    const skip = (page - 1) * limit;

    const search   = req.query.search   || "";
    const category = req.query.category || "";
    const minPrice = req.query.minPrice || "";
    const maxPrice = req.query.maxPrice || "";
    const sort     = req.query.sort     || "newest";

    const filter = {};
    if (search)   filter.name     = { $regex: search, $options: "i" };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === "priceLow")  sortOption = { price: 1 };
    if (sort === "priceHigh") sortOption = { price: -1 };
    if (sort === "rating")    sortOption = { rating: -1 };
    if (sort === "stock")     sortOption = { stock: -1 };

    const totalProducts = await Product.countDocuments(filter);
    const totalPages    = Math.ceil(totalProducts / limit);
    const products      = await Product.find(filter).sort(sortOption).skip(skip).limit(limit);
    const categories    = await Product.distinct("category");

    res.render("products", {
      products, categories,
      currentPage: page, totalPages, totalProducts,
      query: { search, category, minPrice, maxPrice, sort },
    });
  } catch (error) {
    res.status(500).send("Something went wrong while loading products.");
  }
});

// ── GET /products/:id  — product detail page ───────────────
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      req.flash("error", "Product not found.");
      return res.redirect("/products");
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      req.flash("error", "Product not found.");
      return res.redirect("/products");
    }

    // ── Track recently viewed in session ──────────────────
    if (!req.session.recentlyViewed) req.session.recentlyViewed = [];
    const rv = req.session.recentlyViewed;
    // Remove if already there, push to front
    const existingIdx = rv.indexOf(req.params.id);
    if (existingIdx > -1) rv.splice(existingIdx, 1);
    rv.unshift(req.params.id);
    if (rv.length > 7) rv.pop(); // keep max 7 (we exclude current, show 6)

    // ── "You May Also Like" — same category, exclude self ─
    const recommended = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
    })
      .sort({ rating: -1 })
      .limit(4);

    // ── Recently Viewed — load from session IDs ───────────
    const recentIds = rv.filter((id) => id !== req.params.id).slice(0, 6);
    const recentlyViewed = recentIds.length
      ? await Product.find({ _id: { $in: recentIds } })
      : [];

    // Build a gallery array — the product image + up to 3 rotated images
    // (The DB only has one image field, so we simulate a gallery with cycle)
    const allImgs = [];
    for (let i = 1; i <= 20; i++) allImgs.push(`/images/image${i}.webp`);
    const baseIdx = allImgs.indexOf(product.image);
    const gallery = [
      product.image,
      allImgs[(baseIdx + 1) % 20],
      allImgs[(baseIdx + 2) % 20],
      allImgs[(baseIdx + 3) % 20],
    ];

    res.render("product-detail", {
      product,
      gallery,
      recommended,
      recentlyViewed,
    });
  } catch (error) {
    console.error("Product detail error:", error);
    req.flash("error", "Something went wrong.");
    res.redirect("/products");
  }
});

module.exports = router;
