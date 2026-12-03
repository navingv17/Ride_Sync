const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authMiddleware = async (req, res, next) => {
    try {
        const authheader=req.headers.authorization;
        if(!authheader||!authheader.startsWith("Bearer")){
            return res.status(400).json({
                success:false,
                message:"Acess denied, Token req."
            })
        }
        
        const token = authheader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ 
                success:false,
                message: "Access denied" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("_id role");
        if (!user) {
            return res.status(401).json({
                success:false, 
                message: "User not found" });
        }
        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ 
            success:false,
            message: "Invalid token" });
    }
};
module.exports = authMiddleware;