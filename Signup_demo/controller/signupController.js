const signupModel = require('../models/signup');
const bcrypt = require('bcrypt');

const addSignup = async(req, res) => {
    try {
        const {name, email, password} = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const signUp = await signupModel.create({
            name: name, 
            email: email,
            password: hashedPassword
        })

        res.status(201).json({
            message: "created successfully",
            signup: signUp
        })
    } catch (error) {
        res.status(500).json({
            message: "User not recorded",
            error: error.message
        })
    }
}

module.exports = {
    addSignup
}