const {DataTypes} = require('sequelize');
const sequelize = require('../utils/db-connection');

const Expense = sequelize.define('expense', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    expenseAmount:{
        type: DataTypes.DECIMAL,
        allowNull: false
    },
    Description:{
        type: DataTypes.STRING,
        allowNull: false
    },
    Category:{
        type: DataTypes.STRING,
        allowNull: false
    }
})

module.exports = Expense;