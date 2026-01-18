import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String, // makeup, skincare, perfume
  price: Number
});

module.exports = mongoose.model("Product", productSchema);
