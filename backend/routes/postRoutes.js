const express = require("express");

const router = express.Router();

const multer = require("multer");

const {

    createPost,
    getPosts

} = require("../controllers/postController");


// STORAGE

const storage = multer.diskStorage({

    destination:(req,file,cb)=>{

        cb(null,"uploads/");
    },

    filename:(req,file,cb)=>{

        cb(

            null,

            Date.now() +

            "-" +

            file.originalname
        );
    }
});


const upload = multer({

    storage
});


// ROUTES

router.post(

    "/create",

    upload.single("image"),

    createPost
);


router.get("/", getPosts);


module.exports = router;