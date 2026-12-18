const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Shivani@05',
    database: 'testdb'
})

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }

    console.log("connection has been created");

    const createQuery = `create table IF NOT EXISTS Students (
        student_id INT AUTO_INCREMENT PRIMARY KEY,
        Name VARCHAR(20),
        Email VARCHAR(50),
        Age int
    )`

    connection.execute(createQuery, (err) =>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }

        console.log('Table is created')
    })
})

module.exports = connection;