const express= require('express')
const mysql = require('mysql2');

const app = express();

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

    const createQuery = `create table Students (
        student_id INT AUTO_INCREMENT PRIMARY KEY,
        Name VARCHAR(20),
        Email VARCHAR(20)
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

app.get('/',(req, res)=>{
    res.send("Hello world");
})

app.listen(3000, (err)=>{
    console.log("Server is running");
})

//installed npm i mysql2