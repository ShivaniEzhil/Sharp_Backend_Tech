const { sendErrorResponse } = require("../utils/response");

const getProduct = (req, res)=>{
    res.send("Fetching all products");
}

const postProduct = (req, res) =>{
    res.send("Adding a new product")
}

const getProductById = (req, res) =>{
    try{
        const id = parseInt(req.params.id)

        if(isNaN(id)){
            const error = new Error('Invalid Product ID')
            error.statusCode = 400;
            throw error
        }

        res.send(`Fetching product with ID: ${id}`)
    }
    catch(error){
        sendErrorResponse(res, error);
    }
}

module.exports = {
    getProduct,
    postProduct,
    getProductById
}