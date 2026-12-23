const {DataTypes} = require('sequelize');
const sequelize = require('../utils/db-connection');

const Order = sequelize.define('order', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },

    orderId: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    orderAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM('PENDING', 'SUCCESSFUL', 'FAILED'),
        defaultValue: 'PENDING',
        allowNull: false
    }
})

module.exports = Order;