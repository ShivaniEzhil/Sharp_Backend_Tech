
const { User, Bus, Booking } = require('../models');

const addBooking = async (req, res) => {
    try {
        const { userId, BusId, seatNumber } = req.body;

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).send("User not found");
        }

        const bus = await Bus.findByPk(BusId);

        if (!bus) {
            return res.status(404).send("Bus not found");
        }

        const booking = await Booking.create({
            userId,
            BusId,
            seatNumber
        });

        res.status(201).send(booking);

    } catch (error) {
        res.status(500).send(error.message);
    }
};


const getUserBookings = async (req, res) => {
    try {
        const UserId = req.params.id;

        const bookings = await Booking.findAll({
            where: {
                UserId: UserId
            },
            include: [
                {
                    model: Bus,
                    attributes: ['busNumber']
                }
            ]
        });

        res.status(200).send(bookings);

    } catch (error) {
        res.status(500).send(error.message);
    }
};


const getBusBookings = async (req, res) => {
    try {
        const BusId = req.params.id;

        const bookings = await Booking.findAll({
            where: {
                BusId: BusId
            },
            include: [
                {
                    model: User,
                    attributes: ['name', 'email']
                }
            ]
        });

        res.status(200).send(bookings);

    } catch (error) {
        res.status(500).send(error.message);
    }
};


module.exports = {
    addBooking,
    getUserBookings,
    getBusBookings
};
