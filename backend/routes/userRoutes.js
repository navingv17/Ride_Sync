const express=require("express")
const router=express.Router()
const authmiddleware=require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const {getUsers,getuserbyId,updateuserprofile, getProfile, uploadProfile}=require("../controller/userController")
const upload=require("../middleware/uploadmiddleware")

router.get(
    "/getusers", 
    authmiddleware, 
    authorizedrole("admin"), 
    getUsers );
router.get(
    "/getuserbyId", 
    authmiddleware, 
    getuserbyId )

router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

router.post(
  "/upload-profile-photo",
  authmiddleware,
  upload.single("profilePhoto"),
  uploadProfile
);

router.get(
  "/get-profile-photo",
  authmiddleware,
  getProfile
);

module.exports=router;
