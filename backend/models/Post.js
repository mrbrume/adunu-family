const mongoose = require("mongoose");


const postSchema = mongoose.Schema(

    {

        userName:{

            type:String,

            required:true
        },

        caption:{

            type:String,

            required:true
        },

        image:{

            type:String,

            required:true
        },

        createdAt:{

            type:Date,

            default:Date.now
        }
    }
);


module.exports = mongoose.model(

    "Post",

    postSchema
);