const {Sequelize} = require('sequelize');


const sequelize = new Sequelize('busbooking', 'root', 'Shivani@05', {
    host: 'localhost',
    dialect: 'mysql'
});

(async() => {
    try{
        await sequelize.authenticate();
        console.log("Connection with table has been created");
    }
    catch(err){
        console.log(err);
    }
})()

module.exports = sequelize;