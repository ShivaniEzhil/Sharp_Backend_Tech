const express = require('express');
const router = express.Router();

const signupController = require('../controller/signupController');
const loginController = require('../controller/loginController');

router.post('/signup', signupController.addSignup);

router.post('/login', loginController.addLogin);

module.exports = router;