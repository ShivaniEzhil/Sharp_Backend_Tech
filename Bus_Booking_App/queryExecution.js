const express = require('express');
const app = express()

const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Shivani@05',
    database: 'busbooking',
    multipleStatements: true
});

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Connected Successfully");

    const createQuery = 

        `create Table if not exists Users(
            id INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(255),
            email VARCHAR(255)
        );
        
        create Table if not exists Buses(
            id INT PRIMARY KEY AUTO_INCREMENT,
            busNumber int,
            totalSeats int,
            availableSeats int
        );
        
        create Table if not exists Bookings(
            id INT PRIMARY KEY AUTO_INCREMENT,
            seatNumber int
        );

        create Table if not exists Payments(
            id INT PRIMARY KEY AUTO_INCREMENT,
            amountPaid DECIMAL(10,2),
            paymentStatus VARCHAR(255)
        )`;

    connection.query(createQuery, (err) =>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }

        console.log('successfully created Table');
        connection.end();
    })  
})



app.listen(3000);