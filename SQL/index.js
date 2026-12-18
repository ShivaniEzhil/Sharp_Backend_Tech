const express= require('express')
const db = require('./utils/db-connection');

const studentRoute = require('./routes/studentRouter');

const app = express();

app.use(express.json());

app.get('/',(req, res)=>{
    res.send("Hello world");
})

app.use('/students', studentRoute);

app.listen(3000, (err)=>{
    console.log("Server is running");
})

//installed npm i mysql2