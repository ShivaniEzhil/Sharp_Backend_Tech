const express = require('express');
const router = express.Router();

const premiumController = require('../controller/premiumController');
const authenticateUser = require('../middleware/authMiddleware');

router.get('/showleaderboard', authenticateUser, premiumController.showLeaderBoard);

module.exports = router;