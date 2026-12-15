const getProduct = (req, res)=>{
    res.send("Fetching all products");
}

const postProduct = (req, res) =>{
    res.send("Adding a new product")
}

const getProductById = (req, res) =>{
    const id = parseInt(req.params.id)
    res.send(`Fetching product with ID: ${id}`)
}

module.exports = {
    getProduct,
    postProduct,
    getProductById
}