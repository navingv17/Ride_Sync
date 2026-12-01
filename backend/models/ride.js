const mongoose = require("mongoose")
const rideSchema = new mongoose.Schema({
    driverName: {
        type: String,
        required: true
    },
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    departureTime: {
        type: String,
        required: true
    },
    seatsAvailable: {
        type: Number,
        required: true,
        min: 1
    },
    pricePerSeat: {
        type: Number,
        required: true,
        min: 0
    },
    vehicle: {
        type: String,
        required: true
    }
})

module.exports = mongoose.model("Ride", rideSchema)