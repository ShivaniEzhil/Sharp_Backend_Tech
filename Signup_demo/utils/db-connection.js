const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: 'mysql'
    }
);

(async() => {
    try {
        await sequelize.authenticate();
        console.log("connected to the database");
    } catch (error) {
        console.log(error)
    }
})()

module.exports = sequelize;