const getAllProducts = () =>{
    return "Fetching all products"
}

const postAllProducts = () => {
    return "Adding a new product"
}

const getProductsById = (id) => {
    return `Fetching product with ID: ${id}`
}

module.exports = {
    getAllProducts,
    postAllProducts,
    getProductsById
}