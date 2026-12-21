const {Sequelize} = require('sequelize');


const sequelize = new Sequelize('signup', 'root', 'Shivani@05', {
    host: 'localhost',
    dialect: 'mysql'
});


(async() => {
    try {
        await sequelize.authenticate();
        console.log("connected to the database");
    } catch (error) {
        console.log(error)
    }
})()

module.exports = sequelize;