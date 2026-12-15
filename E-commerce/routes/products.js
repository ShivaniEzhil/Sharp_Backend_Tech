const express = require('express');
const router = express.Router();
const controller = require('../controllers/productControl')

router.get("/", controller.getProduct);

router.post("/", controller.postProduct);

router.get("/:id", controller.getProductById);


module.exports = router;