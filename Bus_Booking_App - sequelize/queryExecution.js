const express = require('express');
const app = express()

const db = require('./utils/db-connection');

const userRouter = require('./routers/UserRouter');
const busRouter = require('./routers/busRouter');
const bookingRouter = require('./routers/bookingRouter');

require('./models');

app.use(express.json());

app.use('/users', userRouter);

app.use('/buses', busRouter);

app.use('/bookings', bookingRouter);

db.sync({ alter: true })
    .then(()=>{
        app.listen(3000, (err)=>{
            console.log("Server is running");
        })
    })
    .catch((err)=>{
        console.log(err)
    })