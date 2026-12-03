const Ride = require("../models/ride")
const jwt=require("jsonwebtoken")
const dotenv=require("dotenv")
dotenv.config()
const publishRide = async (req, res) => {
    try {
        const {driverName,from,to,date,departureTime,
               seatsAvailable,pricePerSeat,vehicle} = req.body
        
        if (new Date(date) < new Date(new Date().toDateString())) {
            return res.status(400).json({
                success: false,
                message: "Travel date cannot be in the past"
            })
        }
        const ride = new Ride({
            driverName,from,to,date,departureTime,
            seatsAvailable,pricePerSeat,vehicle
        })

        await ride.save()
        res.status(200).json({
            success: true,
            message: "Ride published successfully",
            ride: ride
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to publish ride",
            error: error.message
        })
    }
}
const getRides = async (req, res) => {
    try {
        const rides = await Ride.find().sort({ date: 1 })
        const token=jwt.sign({
            id:rides._id,
            role:"user"
        },process.env.JWT_SECRET,{
            expiresIn:process.env.JWT_EXPIRES
        })
        res.status(200).json({
            success: true,
            rides: rides
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch rides",
            error: error.message
        })
    }
}


module.exports = { publishRide, getRides }