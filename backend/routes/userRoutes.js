const express=require("express")
const router=express.Router()
const authmiddleware=require("../middleware/authmiddleware");
const rolemiddleware = require("../middleware/rolemiddleware");
const {getUsers,getuserbyId}=require("../controller/userController")

router.get("/getusers", authmiddleware, rolemiddleware("admin"), 
            getUsers );
router.get("/getuserbyId", authmiddleware, 
             getuserbyId )

module.exports=router;
