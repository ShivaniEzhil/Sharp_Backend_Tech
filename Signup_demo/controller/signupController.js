const signupModel = require('../models/signup');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const addSignup = async(req, res) => {
    try {
        const {name, email, password} = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const signUp = await signupModel.create({
            name: name, 
            email: email,
            password: hashedPassword
        })

        const token = jwt.sign({ id: signUp.id }, 'mysecretkey', { expiresIn: '1h' });

        res.status(201).json({
            message: "created successfully",
            token: token,
            userId: signUp.id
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