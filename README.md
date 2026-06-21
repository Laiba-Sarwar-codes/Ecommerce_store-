# Women's Footwear E-Commerce Platform

A full-stack e-commerce web application inspired by the shopping experience of premium footwear brands. The platform is designed to provide a complete online shopping experience for customers while offering comprehensive inventory, product, and sales management capabilities for administrators.

Built using Node.js, Express.js, MongoDB, and EJS, the project follows the MVC (Model-View-Controller) architecture and incorporates modern web development practices, including secure authentication, role-based authorization, RESTful APIs, and dynamic user interactions.

---

## Project Overview

This application simulates a production-level e-commerce platform focused on women's footwear and fashion accessories. Customers can browse products, search and filter items, manage shopping carts, place orders, and track purchases. Administrators can manage products, inventory, and sales data through a dedicated dashboard.

The project was developed to gain practical experience in designing and implementing real-world web applications while understanding the architecture behind modern e-commerce systems.

---

## Core Features

### Customer Features

* Responsive landing page with promotional carousel
* Product catalog with pagination
* Search functionality
* Category-based filtering
* Price range filtering
* Product sorting
* Product detail pages
* Image galleries and product previews
* Product color and size selection
* Shopping cart management
* Wishlist functionality
* Recently viewed products
* Recommended products section
* User registration and authentication
* Profile management
* Checkout process
* Order placement and tracking
* Mobile, tablet, and desktop responsiveness

### Administrative Features

* Secure role-based administration panel
* Product creation, editing, and deletion
* Inventory and stock management
* Product image uploads
* Product search and filtering
* Order management
* Revenue monitoring
* Sales analytics dashboard
* Low stock alerts
* Real-time sales statistics using AJAX

---

## Authentication and Authorization

The application implements secure authentication and authorization mechanisms, including:

* Password hashing using bcryptjs
* Session-based authentication
* MongoDB-backed session storage using connect-mongo
* Role-Based Access Control (RBAC)
* Protected customer and administrator routes
* Flash messaging system
* JWT-secured REST API endpoints

Supported Roles:

* Administrator
* Customer

---

## Sales Dashboard

The platform includes a dynamic sales dashboard that provides:

* Total revenue
* Total orders
* Top-selling products
* Recent transactions

Dashboard metrics are updated periodically using AJAX without requiring a page refresh.

---

## REST API

### Product Endpoints

```http
GET /api/v1/products
GET /api/v1/products/:id
```

### Authentication Endpoints

```http
POST /api/v1/auth/login
```

### User Endpoints

```http
GET /api/v1/user/profile
```

### Order Endpoints

```http
POST /api/v1/orders
```

---

## Technology Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* EJS
* AJAX

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose ODM

### Authentication & Security

* bcryptjs
* express-session
* connect-mongo
* JSON Web Tokens (JWT)

### File Management

* Multer

---

## Database Design

### User

Stores:

* Name
* Email
* Password (hashed)
* Role

### Product

Stores:

* Name
* Description
* Category
* Price
* Discount
* Stock
* Rating
* Images
* Colors
* Sizes

### Cart

Stores:

* User reference
* Product items
* Quantity
* Selected size
* Selected color

### Order

Stores:

* Customer information
* Ordered products
* Total amount
* Payment method
* Shipping details
* Order status

---

## Project Structure

```text
project-root/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── views/
├── public/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── uploads/
│
├── config/
├── seed/
├── server.js
└── package.json
```

---

## Installation

### Clone the Repository

```bash
git clone <repository-url>
cd project-folder
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
JWT_SECRET=your_jwt_secret
```

### Run the Application

```bash
npm start
```

Or during development:

```bash
npm run dev
```

---

## Learning Outcomes

This project provided practical experience in:

* Full-Stack Web Development
* MVC Architecture
* Authentication and Authorization
* REST API Development
* Database Design
* Session Management
* Dynamic User Interfaces
* AJAX Integration
* File Upload Handling
* E-Commerce System Design
* Sales Analytics and Dashboard Development

---

## Author

**Laiba Sarwar**

Software Engineering Student with an interest in Full-Stack Development, Web Technologies, and building scalable software solutions.
