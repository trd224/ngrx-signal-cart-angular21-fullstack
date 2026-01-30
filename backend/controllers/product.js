const Product = require("../models/product");



async function getAllProducts(req, res){
    try{

         const product = await Product.find({});
         return res.status(200).json(product);
    }
    catch(err){
         return res.status(500).json({ error: err });
    }
 }



async function getProductById(req, res) {
  const id = req.params.id;

  try {
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json(product);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}



module.exports = { getAllProducts, getProductById }