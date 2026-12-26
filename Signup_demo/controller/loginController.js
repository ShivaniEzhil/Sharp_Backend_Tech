const signupModel = require('../models/signup');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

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

        const isPasswordCorrect = await bcrypt.compare(
            password,
            userLogin.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign({ id: userLogin.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({
            message: "created successfully",
            token: token,
            userId: userLogin.id
        })
    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({
            message: "User not recorded",
            error: error.message
        })
    }
}

module.exports = {
    addLogin
}