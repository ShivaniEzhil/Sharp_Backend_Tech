const express = require('express');
const router = express.Router();
const controller = require('../controllers/cartControl')

router.get("/:userid", controller.getcartById)

router.post("/:userid", controller.postCartById)

module.exports = router;