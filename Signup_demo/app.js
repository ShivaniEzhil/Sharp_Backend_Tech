const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./utils/db-connection');
const signupRouter = require('./router/userRouter');
const expenseRouter = require('./router/expenseRouter');

app.use(express.json());

app.use(cors());

require('./models');

app.use('/users', signupRouter);

app.use('/expenses', expenseRouter);


db.sync({ alter: true })
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })