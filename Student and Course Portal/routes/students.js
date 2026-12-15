const express = require('express');
const router = express.Router();

const students = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
];

router.get("/", (req, res) => {
    const names = students.map((student)=>{
        return student.name;
    }).join(', ');
    res.send(`Students: ${names}`)
})

router.get("/:id", (req, res) =>{
    const id = parseInt(req.params.id);
    const student = students.find((student)=>{
        return student.id === id
    })
    if(student){
        res.send(`Student: ${student.name}`)
    }
    else{
        res.status(404).send("Student not found")
    }
    
})

module.exports = router;