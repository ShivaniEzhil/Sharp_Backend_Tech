const student = require('./students');
const department = require('./department');

//one to Many Association
department.hasMany(student);
student.belongsTo(department);


module.exports = {
    student,
    department
}