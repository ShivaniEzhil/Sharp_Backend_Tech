const express = require('express');
const app = express()

const userRouter = require('./routers/UserRouter');
const busRouter = require('./routers/busRouter');

app.use(express.json());

app.use('/users', userRouter);

app.use('/buses', busRouter);

app.listen(3000);