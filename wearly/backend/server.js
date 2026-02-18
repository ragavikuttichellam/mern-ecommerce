
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (Mongoose 7+ syntax)
mongoose.connect("mongodb://127.0.0.1:27017/wearly")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Models
const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  sizes: [String],
  colors: [String],
  stock: Number,
  image: String
});
const Product = mongoose.model("Product", productSchema);

const orderSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  address: String,
  city: String,
  pincode: String,
  items: Array,
  total: Number,
});
const Order = mongoose.model("Order", orderSchema);

// Routes
app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post("/api/products", async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.json(newProduct);
});

app.put("/api/products/:id", async (req, res) => {
  const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedProduct);
});

app.delete("/api/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

app.post("/api/orders", async (req, res) => {
  const newOrder = new Order(req.body);
  await newOrder.save();
  res.json(newOrder);
});

app.get("/api/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
