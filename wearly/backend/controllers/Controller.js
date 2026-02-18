const Product = require("../models/Product");

// Get all products
exports.getProducts = async (req,res)=>{
    const products = await Product.find();
    res.json(products);
};

// Create product
exports.createProduct = async (req,res)=>{
    const product = new Product(req.body);
    await product.save();
    res.json(product);
};

// Update product
exports.updateProduct = async (req,res)=>{
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true});
    res.json(product);
};

// Delete product
exports.deleteProduct = async (req,res)=>{
    await Product.findByIdAndDelete(req.params.id);
    res.json({message:"Product deleted"});
};
