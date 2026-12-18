const db = require('../utils/db-connection')

const getUser = (req, res) => {
    const getQuery = `SELECT * FROM users`;

    db.execute(getQuery, (err, result) => {
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        res.status(200).send(result);
    })
}

const addUser = (req, res) =>{
    const {name, email} =  req.body;
    const addQuery = `INSERT INTO users(name, email) VALUES(?,?)`;

    db.execute(addQuery, [name, email], (err) => {
        if(err){
            console.log(err);
            res.status(500).send(err.message);
            return;
        }

        res.status(200).send("User created");
    })
}

module.exports = {
    getUser,
    addUser
}