const logger = require('../utils/logger');
const cashfree = require('../services/cashfreeServices');
const Order = require('../models/order');
const SignUp = require('../models/signup');
const { v4: uuidv4 } = require('uuid');

const createOrder = async (req, res) => {
    try {
        const orderId = `order_${uuidv4()}`;

        const orderAmount = 1.00;

        const request = {
            order_amount: orderAmount,
            order_currency: "INR",
            order_id: orderId,

            customer_details: {
                customer_id: String(req.user.id),
                customer_phone: "9999999999"
            },

            order_meta: {
                return_url: `http://127.0.0.1:5500/Frontend/tracker.html?order_id=${orderId}`
            }
        };

        const response = await cashfree.PGCreateOrder(request);

        await Order.create({
            orderId: orderId,
            orderAmount: orderAmount,
            status: 'PENDING',
            signupTableId: req.user.id
        });

        res.status(201).json({
            message: "Order created successfully",
            orderId: orderId,
            paymentSessionId: response.data.payment_session_id
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).json({
            message: error.response?.data?.message || error.message
        });
    }
};


const verifyPayment = async (req, res) => {
    try {
        const { orderId } = req.body;

        // Find the order belonging to the logged-in user
        const order = await Order.findOne({
            where: {
                orderId: orderId,
                signupTableId: req.user.id
            }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Ask Cashfree for the actual order status
        const orderResponse = await cashfree.PGFetchOrder(orderId);

        console.log("Cashfree order response:", orderResponse.data);

        if (orderResponse.data.order_status === 'PAID') {

            await order.update({
                status: 'SUCCESSFUL'
            });

            const user = await SignUp.findByPk(req.user.id);

            if (user) {
                await user.update({
                    isPremium: true
                });
            }

            return res.status(200).json({
                message: "Transaction successful",
                status: "SUCCESSFUL"
            });
        }

        // Check individual payment attempts
        const paymentResponse = await cashfree.PGOrderFetchPayments(orderId);

        const payments = paymentResponse.data;

        console.log("Cashfree payment response:", payments);

        const hasSuccess = payments.some(
            payment => payment.payment_status === 'SUCCESS'
        );

        const hasPending = payments.some(
            payment => payment.payment_status === 'PENDING'
        );

        const allFailed = payments.length > 0 && payments.every(
            payment => ['FAILED', 'USER_DROPPED', 'VOID', 'CANCELLED']
                .includes(payment.payment_status)
        );

        if (hasSuccess) {
            return res.status(200).json({
                message: "Payment is being confirmed",
                status: "PENDING"
            });
        }

        if (allFailed && !hasPending && order.status !== 'SUCCESSFUL') {
            await order.update({
                status: 'FAILED'
            });

            return res.status(200).json({
                message: "TRANSACTION FAILED",
                status: "FAILED"
            });
        }

        return res.status(200).json({
            message: "Payment is still pending",
            status: "PENDING"
        });

    } catch (error) {
        logger.error('Error fetching expenses', {
            message: error.message,
            stack: error.stack
        });

        res.status(500).json({
            message: error.response?.data?.message || error.message
        });
    }
};


module.exports = {
    createOrder,
    verifyPayment
};