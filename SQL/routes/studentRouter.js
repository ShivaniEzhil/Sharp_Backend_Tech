const express = require('express');
const router = express.Router();

const studentControl = require('../controller/studentController');

router.post('/add', studentControl.addEntries);

router.put('/update/:id', studentControl.updateEntries);

router.delete('/delete/:id', studentControl.deleteEntries);

module.exports = router;