const productService = require('../services/productServices');

const getProduct = (req, res)=>{
    const result = productService.getAllProducts();
    res.send(result);
}

const postProduct = (req, res) =>{
    const result = productService.postAllProducts();
    res.send(result)
}

const getProductById = (req, res) =>{
    const id = parseInt(req.params.id)
    const result = productService.getProductsById();
    res.send(result);
}

module.exports = {
    getProduct,
    postProduct,
    getProductById
}