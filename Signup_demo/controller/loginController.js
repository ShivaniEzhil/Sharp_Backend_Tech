const signupModel = require('../models/signup');

const addLogin = async(req, res) => {
    try {
        const {email, password} = req.body;
        const userLogin = await signupModel.findOne({
            where:{
                email: email
            }
        });

        if(!userLogin){
            return res.status(404).json({
                message: "User not Found"
            })
        }

        if (userLogin.password !== password) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        res.status(201).json({
            message: "created successfully",
            userLogin: userLogin
        })
    } catch (error) {
        res.status(500).json({
            message: "User not recorded",
            error: error.message
        })
    }
}

module.exports = {
    addLogin
}