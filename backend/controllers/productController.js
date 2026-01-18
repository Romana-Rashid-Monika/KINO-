import Product from "../models/Product";

exports.getProducts = async (req, res) => {
  const products = await Product.find({ category: req.params.category });
  res.json(products);
};
