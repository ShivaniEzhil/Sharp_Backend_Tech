const express = require('express');
const router = express.Router();

const userController = require('../controller/userController');
const bookingController = require('../controller/bookingController');

router.get('/:id/bookings', bookingController.getUserBookings);

router.get("/", userController.getUser);

router.post("/", userController.addUser);


module.exports = router;