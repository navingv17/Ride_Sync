const express=require("express")
const cors=require("cors")
const dotenv=require("dotenv")
dotenv.config()
const connectDB=require("./config/db")
connectDB()
const errormiddleware=require("./middleware/errorhandlingmiddleware")

const userRoutes=require("./routes/userRoutes")
const rideRoutes = require("./routes/rideRoutes")
const authRoutes = require("./routes/authRoutes")

const app=express()
app.use(cors())
app.use(express.json())

app.use("/api/users",userRoutes)
app.use("/api/rides", rideRoutes)
app.use("/api/auth", authRoutes);
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})
