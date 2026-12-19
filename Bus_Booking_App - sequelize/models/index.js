const User = require('./userModels');
const Booking = require('./booking');
const Bus = require('./Bus');
const Payment = require('./payment');

//one to many
User.hasMany(Booking);
Booking.belongsTo(User);

Bus.hasMany(Booking);
Booking.belongsTo(Bus);


module.exports = {
    User,
    Booking,
    Bus,
    Payment
}