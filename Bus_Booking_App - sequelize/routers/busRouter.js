const express = require('express');
const router = express.Router();

const busController = require('../controller/busController');
const bookingController = require('../controller/bookingController');

router.get('/:id/bookings', bookingController.getBusBookings);

router.post('/', busController.addBuses);

router.get('/available/:seats', busController.getAvailableSeats);

module.exports = router;