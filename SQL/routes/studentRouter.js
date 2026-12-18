const express = require('express');
const router = express.Router();

const studentControl = require('../controller/studentController');

router.post('/', studentControl.addEntries);

router.put('/:id', studentControl.updateEntries);

router.delete('/:id', studentControl.deleteEntries);

// router.get('/', studentControl.getEntries);

// router.get('/:id', studentControl.getIdEntries);

module.exports = router;