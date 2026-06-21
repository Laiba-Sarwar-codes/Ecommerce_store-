const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { isLoggedIn } = require("../middleware/authMiddleware");

// POST /cart/add  — called by product listing + product detail AJAX
router.post("/add", isLoggedIn, async (req, res) => {
  try {
    const { productId, quantity = 1, color = "", size = "" } = req.body;
    const qty = Math.max(1, parseInt(quantity) || 1);

    const product = await Product.findById(productId);
    if (!product) {
      return res.json({ success: false, message: "Product not found." });
    }
    if (product.stock < 1) {
      return res.json({ success: false, message: "This product is out of stock." });
    }

    let cart = await Cart.findOne({ user: req.session.user.id });
    if (!cart) {
      cart = new Cart({ user: req.session.user.id, items: [] });
    }

    const existing = cart.items.find(
      (i) => i.product.toString() === productId && i.color === color && i.size === size
    );

    if (existing) {
      existing.quantity = Math.min(existing.quantity + qty, product.stock);
    } else {
      cart.items.push({
        product: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: qty,
        color,
        size,
      });
    }

    await cart.save();

    const totalItems = cart.items.reduce((s, i) => s + i.quantity, 0);
    return res.json({
      success: true,
      message: `${product.name} added to cart!`,
      cartCount: totalItems,
    });
  } catch (err) {
    console.error("Cart add error:", err);
    return res.json({ success: false, message: "Unable to add to cart." });
  }
});

// GET /cart  — view cart page
router.get("/", isLoggedIn, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.session.user.id }).populate("items.product");
    const items = cart ? cart.items : [];
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    res.render("cart", { items, subtotal });
  } catch (err) {
    req.flash("error", "Unable to load cart.");
    res.redirect("/products");
  }
});

// POST /cart/remove/:itemId
router.post("/remove/:itemId", isLoggedIn, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.session.user.id });
    if (cart) {
      cart.items = cart.items.filter((i) => i._id.toString() !== req.params.itemId);
      await cart.save();
    }
    req.flash("success", "Item removed from cart.");
    res.redirect("/cart");
  } catch (err) {
    req.flash("error", "Could not remove item.");
    res.redirect("/cart");
  }
});

module.exports = router;
