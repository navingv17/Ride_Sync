const User= require("../models/user")
const bcrypt=require("bcrypt")
const registerUser=async(req, res)=>{
    try{
        const {name,email,password}=req.body

        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"fields are missing"
            })
        }
        const extinguser=await User.findOne({email})
        if(extinguser){
            return res.status(409).json({
                success:false,
                message:"already exists",
                exist:true
            })
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data=new User({
            name,
            email,
            password:hashedpassword
        })
        await data.save()
        res.status(200).json({
            success:true,
            message:"Data stored",
            data: data
        })
    }catch(error){
        if(error.name==="ValidationError"){
            return res.status(409).json({
            success:false,
            message:error.message
            })
        }
        if(error.code===11000){
            return res.status(400).json({
                success:false,
                message:"Email already exists",
            })
        }
        console.error("Registration Error:", error);
        res.status(500).json({
            success:false,
            message:"Registration failed"
        })
    }
}

const loginUser=async(req,res)=>{
    try{
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user){
        return res.status(400).json({
            success:false,
            message:"No user id found"
        })
    }
    const isLogin= await bcrypt.compare(password,user.password)
    if(!isLogin){
        return res.status(400).json({
            success:false,
            message:"incorrect password"    
        })
    }
     res.status(200).json({
        success:true,
        message:"login success",
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            password:user.password,
        }    
    })
    }
    catch(error){
    res.status(500).json({
        success:false,
        message:"Login failed",
        data:error.message
    })
    }
}

module.exports={registerUser,loginUser}