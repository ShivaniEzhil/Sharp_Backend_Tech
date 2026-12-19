const courseModel = require('../models/courses');
const studentModel = require('../models/students');

const addCourse = async(req, res) => {
    try {
        const {name} = req.body;
        const course = await courseModel.create({'name': name});
        res.status(201).send(course);
    } catch (error) {
        res.status(500).send(error.message);
    }
}

const addStudentToCourses = async(req, res) => {
    try {
        const {studentId, courseId} = req.body;

        const student = await studentModel.findByPk(studentId)
        const course = await courseModel.findAll({
            where:{
                id: courseId
            }
        })

        await student.addCourse(course);

        const updatedStudent = await studentModel.findByPk(studentId, {include:courseModel})
        res.status(200).send(updatedStudent);

    } catch (error) {
        res.status(500).send(error.message);
    }
}


module.exports = {
    addCourse,
    addStudentToCourses
}