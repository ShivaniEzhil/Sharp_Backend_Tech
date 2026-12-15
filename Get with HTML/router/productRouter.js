const express = require('express')
const router = express.Router();

const productControl = require('../controller/productControl');

router.get("/", productControl.getproduct)

router.post("/", productControl.postProduct);

module.exports = router;