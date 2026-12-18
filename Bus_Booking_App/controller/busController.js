const db = require('../utils/db-connection')

const addBuses = (req, res) =>{
    const {busNumber, totalSeats, availableSeats} = req.body;
    
    const addQuery = `INSERT INTO buses(busNumber, totalSeats, availableSeats) VALUES(?,?,?)`;

    db.execute(addQuery, [busNumber, totalSeats, availableSeats], (err)=>{
        if(err){
            console.log(err);
            res.status(500).send(err.message);
            return;
        }

        res.status(200).send("Succesfully added to buses");
    })
}

const getAvailableSeats = (req, res) => {
    const {seats} = req.params;
    
    const getSeatsQuery = `SELECT * FROM buses WHERE availableSeats > ?`;

    db.execute(getSeatsQuery, [seats], (err, result) =>{
        if(err){
            console.log(err);
            res.status(500).send(err.message);
            return; 
        }

        res.status(200).send(result);
    })
}

module.exports = {
    addBuses,
    getAvailableSeats
}