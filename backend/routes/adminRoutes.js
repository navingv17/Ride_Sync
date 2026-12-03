const express = require("express");
const router = express.Router();
const {adminLogin, getUsers} = require("../controller/adminController");

const authMiddleware = require("../middleware/authmiddleware");
const roleMiddleware = require("../middleware/rolemiddleware");

router.post("/adminLogin", adminLogin);

router.get(
    "/users",
    authMiddleware,
    roleMiddleware("admin"),
    getUsers
);

module.exports = router;