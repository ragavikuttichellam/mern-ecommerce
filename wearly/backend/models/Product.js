const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String },
  price: { type: Number, required: true },
  sizes: [String],
  colors: [String],
  stock: { type: Number, default: 0 },
  image: String,
  video: String,
  trending: { type: Boolean, default: false }
});

module.exports = mongoose.model("Product", productSchema);
