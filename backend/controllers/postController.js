const Post = require("../models/Post");


// ================= CREATE POST =================

const createPost = async (req, res) => {

    try{

        const { userName, caption } = req.body;

        const image = req.file

        ? req.file.filename

        : "";


        const post = await Post.create({

            userName,
            caption,
            image
        });


        res.status(201).json({

            message:"Post Created ❤️",

            post
        });

    }catch(error){

        res.status(500).json({

            message:error.message
        });
    }
};



// ================= GET POSTS =================

const getPosts = async (req, res) => {

    try{

        const posts = await Post.find()

        .sort({ createdAt:-1 });


        res.status(200).json(posts);

    }catch(error){

        res.status(500).json({

            message:error.message
        });
    }
};


module.exports = {

    createPost,
    getPosts
};