const express = require('express');
const app = express();

const usersRouter = require('./routes/users');
const productRouter = require('./routes/products')
const cartRouter = require('./routes/cart-management')

app.use("/users", usersRouter)
app.use("/products", productRouter)
app.use("/cart", cartRouter)

app.listen(4000);