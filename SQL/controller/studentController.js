const db = require('../utils/db-connection');

//inserting values
const addEntries = (req, res) =>{
    const {email, name, age} = req.body;
    const insertQuery = `
        Insert into students (email, name, age)
        values (?, ?, ?)
    `;

    db.execute(insertQuery, [email, name, age], (err) =>{
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }
        console.log('value has been inserted');
        res.status(200).send(`Student with name ${name} successfully added`);
    })
}

const updateEntries = (req, res) => {
    const {id} = req.params;
    const {name, age, email} = req.body;
    const updateQuery = 
    `   UPDATE students
        SET name = ?, age = ?, email = ?
        WHERE student_id = ?;
    `;

    db.execute(updateQuery, [name, age, email, id], (err, result) => {
        if(err){
            console.log(err);
            res.status(500).send(err.message);
            return;
        }

        if(result.affectedRows === 0){
            res.status(404).send("Student not found");
            return;
        }

        res.status(200).send("User has been updated");
    })
}

const deleteEntries = (req, res) =>{
    const {id} = req.params;
    const deleteQuery = `DELETE FROM students WHERE student_id = ?`;

    db.execute(deleteQuery, [id], (err, result) => {
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        if(result.affectedRows === 0){
            res.status(404).send("Student not found");
            return;
        }

        res.status(200).send("User deleted Successfully");
    })
}

const getEntries = (req, res) => {
    const getQuery = `SELECT * FROM students`;

    db.execute(getQuery, (err, result) => {
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        res.status(200).send(result);
    })
}

const getIdEntries = (req, res) => {
    const {id} = req.params;

    const getIdQuery = `SELECT * FROM students WHERE student_id = ?`;

    db.execute(getIdQuery, [id], (err, result) => {
        if(err){
            console.log(err.message);
            res.status(500).send(err.message);
            return;
        }

        if(result.length === 0){
            res.status(400).send("Student not found");
            return;
        }

        res.status(200).send(result);
    })
}

module.exports = {
    addEntries,
    updateEntries,
    deleteEntries,
    getEntries,
    getIdEntries
}