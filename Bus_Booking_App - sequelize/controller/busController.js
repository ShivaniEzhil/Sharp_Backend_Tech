const Bus = require('../models/Bus');
const { Op } = require('sequelize');


const addBuses = async (req, res) =>{
    try {
        const {busNumber, totalSeats, availableSeats} = req.body;
        const newBus = await Bus.create({
            busNumber: busNumber,
            totalSeats: totalSeats,
            availableSeats: availableSeats
        })

        res.status(201).send("creates bus successfully");
    } catch (error) {
        res.status(500).send(error.message);
    }    
}

const getAvailableSeats = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        if (!Number.isInteger(seats) || seats < 0) {
            return res.status(400).send("Please provide a valid seat number");
        }

        const buses = await Bus.findAll({
            where: {
                availableSeats: {
                    [Op.gt]: seats
                }
            }
        });

        res.status(200).send(buses);
    } catch (error) {
        res.status(500).send(error.message);
    }
    
}

module.exports = {
    addBuses,
    getAvailableSeats
}