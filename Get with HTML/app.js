const express  = require('express');
const app = express();

const productRouter = require('./router/productRouter')

app.use("/api/products", productRouter);

app.listen(3000);