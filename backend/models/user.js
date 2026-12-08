const mongoose=require("mongoose")
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true,
        minlength:[3,"Name must be 3characters minimum."]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        trim:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[5,"Password must be 5characters minimum."]
    },
    role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})    
module.exports=mongoose.model("User",userSchema)