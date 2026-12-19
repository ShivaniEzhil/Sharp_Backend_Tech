const express= require('express')
const db = require('./utils/db-connection');

const studentRoute = require('./routes/studentRouter');
const courseRoute = require('./routes/courseRouter');

require('./models');

const app = express();

app.use(express.json());

app.use('/students', studentRoute);
app.use('/courses', courseRoute);

db.sync({ alter: true })
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })


//installed npm i mysql2