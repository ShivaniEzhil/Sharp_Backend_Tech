const signupModel = require('../models/signup');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

const addSignup = async(req, res) => {
    try {
        const {name, email, password} = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const signUp = await signupModel.create({
            name: name, 
            email: email,
            password: hashedPassword
        })

        const token = jwt.sign({ id: signUp.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({
            message: "created successfully",
            token: token,
            userId: signUp.id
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

const getUserProfile = async (req, res) => {
    try {
        const user = await signupModel.findByPk(req.user.id, {
            attributes: ['id', 'name', 'email', 'isPremium']
        });

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            user: user
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addSignup,
    getUserProfile
}