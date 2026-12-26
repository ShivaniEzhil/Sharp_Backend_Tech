const SignUp = require('./signup');
const Expense = require('./expense');
const Order = require('./order');
const ForgotPasswordRequest = require('./forgotPassword');

// One to many
SignUp.hasMany(Expense);

Expense.belongsTo(SignUp);

//one to many
SignUp.hasMany(Order, {
    foreignKey: 'signupTableId'
});

Order.belongsTo(SignUp, {
    foreignKey: 'signupTableId'
});

//Many to one
SignUp.hasMany(ForgotPasswordRequest, {
    foreignKey: 'signupTableId'
});

ForgotPasswordRequest.belongsTo(SignUp, {
    foreignKey: 'signupTableId'
});

module.exports = {
    SignUp,
    Expense,
    Order,
    ForgotPasswordRequest
};