const express  = require('express');
const app = express();

const productRouter = require('./router/productRouter')

app.use(express.static('public'));
app.use(express.json());

app.use("/api/products", productRouter);

app.listen(3000);