const express = require('express');
const router = express.Router();

const courses = [
    { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },
    { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" }
];

router.get("/", (req, res) => {
    const names = courses.map((course)=>{
        return course.name;
    }).join(', ');
    res.send(`Students: ${names}`)
})

router.get("/:id", (req, res) =>{
    const id = parseInt(req.params.id);
    const course = courses.find((course)=>{
         return course.id === id
    })
    if(course){
        res.send(`Course: ${course.name}, Description: ${course.description}`)
    }
    else{
        res.status(404).send("Course not found")
    }
    
})

module.exports = router;