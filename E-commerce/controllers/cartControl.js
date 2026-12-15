const getcartById = (req, res) =>{
    const userId = req.params.userid
    res.send(`Fetching cart for user with ID: ${userId}`)
}

const postCartById = (req, res) => {
    const userId = req.params.userid
    res.send(`Adding product to cart for user with ID: ${userId}`)
}

module.exports = {
    getcartById,
    postCartById
}