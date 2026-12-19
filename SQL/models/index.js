const student = require('./students');
const department = require('./department');
const courses = require('./courses');
const studentCourses = require('./studentCourses');

//one to Many Association
department.hasMany(student);
student.belongsTo(department);

//Many to many associations
student.belongsToMany(courses, {through: studentCourses});
courses.belongsToMany(student, {through: studentCourses})

module.exports = {
    student,
    department,
    courses,
    studentCourses
}