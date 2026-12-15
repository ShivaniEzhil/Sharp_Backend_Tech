const express = require('express');
const router = express.Router();
const controller = require('../controllers/userControl')

router.get("/", controller.getUser)

router.post("/", controller.postUser)

router.get("/:id", controller.getUserbyId)

module.exports = router;