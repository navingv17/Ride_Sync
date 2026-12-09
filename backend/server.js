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
const limiter = require("./middleware/ratelimitingmiddleware")

const app=express()
const allowedorigins=["http://localhost:5173","https://ride-sync-mc2h.vercel.app"]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }
        else{
            callback(new Error("Not allowed by cors"))
        }
    },
    methods:["PUT","POST","GET","PATCH","DELETE"],
    allowedHeader:["Content-type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())

app.use("/api/users",userRoutes)
app.use("/api/rides", rideRoutes)
app.use("/api/auth",limiter ,authRoutes);
app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
})
