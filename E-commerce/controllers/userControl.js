const {sendErrorResponse} = require('../utils/response');

const getUser = (req, res)=>{
    res.send("Fetching all users");
}

const postUser = (req, res) =>{
    res.send("Adding a new user")
}

const getUserbyId = (req, res) =>{
    try{
        const id = parseInt(req.params.id)

        if(isNaN(id)){
            const error = new Error('Invalid user ID')
            error.statusCode = 400;
            throw error
        }

        res.send(`Fetching user with ID: ${id}`)
    }
    catch(error){
        sendErrorResponse(res, error);
    }
}

module.exports = {
    getUser,
    postUser,
    getUserbyId
}