const express = require('express');
const router = express.Router();

const aiController = require('../controller/aiController');
const authenticateUser = require('../middleware/authMiddleware');

router.post('/suggest-category', authenticateUser, aiController.getCategory);

module.exports = router;