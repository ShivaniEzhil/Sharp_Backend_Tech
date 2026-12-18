const express= require('express')
const db = require('./utils/db-connection');

const studentRoute = require('./routes/studentRouter');

const studentModel = require('./models/students');

const app = express();

app.use(express.json());

app.use('/students', studentRoute);

db.sync({force: true})
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })


//installed npm i mysql2