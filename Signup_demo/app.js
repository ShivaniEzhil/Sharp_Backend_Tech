const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./utils/db-connection');
const signupRouter = require('./router/signupRouter');

app.use(express.json());

app.use(cors());

app.use('/users', signupRouter);


db.sync({ alter: true })
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })