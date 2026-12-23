const express = require('express');
const router = express.Router();

const orderController = require('../controller/orderController');
const authenticateUser = require('../middleware/authMiddleware');

router.post('/create-order', authenticateUser, orderController.createOrder);

router.post('/verify-payment', authenticateUser, orderController.verifyPayment);

module.exports = router;