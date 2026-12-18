const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const Payment = sequelize.define("Payment", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    amountPaid: {
        type: DataTypes.DECIMAL(10, 2)
    },
    paymentStatus: {
        type: DataTypes.STRING(255)
    }
});

module.exports = Payment;