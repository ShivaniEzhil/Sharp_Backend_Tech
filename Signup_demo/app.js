require('dotenv').config();

const express = require('express');
const app = express();

const cors = require('cors');
const db = require('./utils/db-connection');

const signupRouter = require('./router/userRouter');
const expenseRouter = require('./router/expenseRouter');
const orderRouter = require('./router/orderRouter');
const premiumRouter = require('./router/premiumRouter');
const aiRouter = require('./router/aiRouter');
const passwordRouter = require('./router/passwordRouter');

app.use(express.json());

app.use(cors());

require('./models');

app.use('/users', signupRouter);

app.use('/expenses', expenseRouter);

app.use('/orders', orderRouter);

app.use('/premium', premiumRouter);

app.use('/ai', aiRouter);

app.use('/password', passwordRouter);

db.sync({ alter: true })
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })