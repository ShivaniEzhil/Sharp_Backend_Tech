const { sendErrorResponse } = require("../utils/response");

const getcartById = (req, res) =>{
    try{
        const userId = req.params.userid

        if(!userId){
            const error = new Error('User ID is required');
            error.statusCode = 400;
            throw error;
        }

        res.send(`Fetching cart for user with ID: ${userId}`)
    }
    catch(error){
        sendErrorResponse(res, error);
    }
    
}

const postCartById = (req, res) => {
    try{
        const userId = req.params.userid

        if(!userId){
            const error = new Error('User ID is required');
            error.statusCode = 400;
            throw error;
        }

        res.send(`Adding product to cart for user with ID: ${userId}`)
    }
    catch(error){
        sendErrorResponse(res, error);
    }
    
}

module.exports = {
    getcartById,
    postCartById
}