const express = require("express");

const router = express.Router();

const upload = require("../config/multer");

const {

    registerUser,
    loginUser

} = require("../controllers/authController");

// REGISTER ROUTE

router.post(

    "/register",

    upload.single("profileImage"),

    registerUser
);
// LOGIN ROUTE

router.post("/login", loginUser);

module.exports = router;
