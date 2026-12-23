const SignUp = require('./signup');
const Expense = require('./expense');
const Order = require('./order')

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


module.exports = {
    SignUp,
    Expense,
    Order
};