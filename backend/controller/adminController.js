const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user || user.role !== "admin") {
            return res.status(401).json({
                message: "Admin not found"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { id: user._id,
              role:user.role  
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            success:true,
            message: "Admin login successful",
            token:token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getUsers = async (req, res) => {
    try {
         const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer")) {        
            return res.status(401).json({
                success:false, 
                message: "Access denied. No token provided." });       }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden. Admins only." });
    }
        const users = await User.find().select("-password");

        res.json(users);

     }catch (error) {
        res.status(500).json({ message: error.message });
    }}

module.exports={adminLogin, getUsers}