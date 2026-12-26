const express = require('express');
const router = express.Router();

const passwordController = require('../controller/passwordController');

router.post('/forgotpassword', passwordController.forgotPassword);

router.get('/resetpassword/:requestId', passwordController.resetPasswordPage);

router.post('/resetpassword/:requestId', passwordController.updatePassword);

module.exports = router;