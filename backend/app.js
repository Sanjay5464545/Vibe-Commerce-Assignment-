// app.js - simple in-memory backend for the mock cart
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --- Mock products (5 items) ---
const products = [
  { id: "p1", name: "Basic Tee", price: 199.0 },
  { id: "p2", name: "Coffee Mug", price: 249.0 },
  { id: "p3", name: "Sneakers", price: 2499.0 },
  { id: "p4", name: "Cap", price: 299.0 },
  { id: "p5", name: "Notebook", price: 99.0 },
];

// --- In-memory cart structure ---
// cartItems: [{ id: cartItemId, productId, name, price, qty }]
let cartItems = [];

// GET /api/products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// GET /api/cart -> return items + total
app.get("/api/cart", (req, res) => {
  const total = cartItems.reduce((s, it) => s + it.price * it.qty, 0);
  res.json({ items: cartItems, total });
});

// POST /api/cart -> add { productId, qty }
app.post("/api/cart", (req, res) => {
  const { productId, qty = 1 } = req.body;
  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(400).json({ error: "Invalid productId" });

  // If same product exists in cart, update qty
  const existing = cartItems.find((c) => c.productId === productId);
  if (existing) {
    existing.qty += Number(qty);
    return res.json({ message: "Cart updated", item: existing });
  }

  const newItem = {
    id: uuidv4(),
    productId: product.id,
    name: product.name,
    price: product.price,
    qty: Number(qty),
  };
  cartItems.push(newItem);
  res.status(201).json({ message: "Added to cart", item: newItem });
});

// DELETE /api/cart/:id -> remove cart item by cartItem id
app.delete("/api/cart/:id", (req, res) => {
  const id = req.params.id;
  const before = cartItems.length;
  cartItems = cartItems.filter((c) => c.id !== id);
  if (cartItems.length === before) return res.status(404).json({ error: "Item not found" });
  res.json({ message: "Removed" });
});

// PUT /api/cart/:id -> set qty for cart item
app.put("/api/cart/:id", (req, res) => {
  const id = req.params.id;
  const { qty } = req.body;
  if (qty == null || isNaN(qty) || qty < 1) {
    return res.status(400).json({ error: "Invalid qty" });
  }
  const item = cartItems.find((c) => c.id === id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  item.qty = Number(qty);
  res.json({ message: "Quantity updated", item });
});


// POST /api/checkout -> { cartItems } returns mock receipt
app.post("/api/checkout", (req, res) => {
  const { cart = [], name, email } = req.body;
  // calculate total server-side to be safe
  const total = cart.reduce((s, it) => s + Number(it.price) * Number(it.qty), 0);
  const receipt = {
    receiptId: uuidv4(),
    name: name || "Guest",
    email: email || null,
    total,
    createdAt: new Date().toISOString(),
    items: cart,
  };

  // Reset in-memory cart to simulate cleared cart after checkout
  cartItems = [];
  res.json({ message: "Checkout success", receipt });
});


// simple health
app.get("/", (req, res) => res.send("Vibe Commerce Mock Cart API"));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
