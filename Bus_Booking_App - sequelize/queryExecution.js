const express = require('express');
const app = express()

const db = require('./utils/db-connection');

const userRouter = require('./routers/UserRouter');
const busRouter = require('./routers/busRouter');

const userModel = require('./models/userModels');
const busModel = require('./models/Bus');
const bookingModel = require('./models/booking');
const paymentModel = require('./models/payment');

app.use(express.json());

app.use('/users', userRouter);

app.use('/buses', busRouter);

db.sync()
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })