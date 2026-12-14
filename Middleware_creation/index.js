const express = require('express');
const app = express()

//middleware
app.use((req, res, next) => {
    req.user = "guest";
    next();
})

//route
app.get("/Welcome", (req, res, next) =>{
    res.send(`<h1>Welcome, ${req.user}!</h1>`);
})

app.listen(3000);