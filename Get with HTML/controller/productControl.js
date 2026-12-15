const path = require('path')

const getproduct = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "products.html"));
}

module.exports = {
    getproduct
}