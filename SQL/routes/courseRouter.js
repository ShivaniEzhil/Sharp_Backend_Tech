const courseController = require('../controller/courseController');

const express = require('express');
const router = express.Router();

router.post('/addCourses', courseController.addCourse);

router.post('/studentcourses', courseController.addStudentToCourses);


module.exports = router;