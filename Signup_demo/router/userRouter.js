const express = require('express');
const router = express.Router();

const signupController = require('../controller/signupController');
const loginController = require('../controller/loginController');
const authenticateUser = require('../middleware/authMiddleware');

router.post('/signup', signupController.addSignup);

router.post('/login', loginController.addLogin);

router.get('/profile', authenticateUser, signupController.getUserProfile);

module.exports = router;