const express = require("express")
const router = express.Router()
const {publishRide,getRides} = require("../controller/rideController")

router.post("/publish", publishRide)
router.get("/all", getRides)

module.exports = router