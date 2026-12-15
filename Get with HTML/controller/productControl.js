const path = require('path')

const getproduct = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "products.html"));
}

const postProduct = (req, res) => {
    const data = req.body;
    res.json({value: data.productName})
}

module.exports = {
    getproduct,
    postProduct
}