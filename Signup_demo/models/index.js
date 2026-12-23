const SignUp = require('./signup');
const Expense = require('./expense');

// One to many
SignUp.hasMany(Expense);


Expense.belongsTo(SignUp);

module.exports = {
    SignUp,
    Expense
};