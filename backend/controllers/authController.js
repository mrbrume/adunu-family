const User = require("../models/User");

const bcrypt = require("bcryptjs");


// ================= REGISTER USER =================

const registerUser = async (req, res) => {

    try{

        const { name, email, birthday, password } = req.body;


        // GET IMAGE

        const profileImage = req.file
        ? req.file.filename
        : "";


        // CHECK EXISTING USER

        const existingUser = await User.findOne({ email });

        if(existingUser){

            return res.status(400).json({

                message: "User already exists"
            });
        }


        // HASH PASSWORD

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password, salt);


        // CREATE USER

        const user = await User.create({

            name,
            email,
            birthday,
            password: hashedPassword,
            profileImage
        });


        res.status(201).json({

            message: "User Registered Successfully ❤️",
            user
        });

    }catch(error){

        res.status(500).json({

            message: error.message
        });
    }
};




// ================= LOGIN USER =================

const loginUser = async (req, res) => {

    try{

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(!user){

            return res.status(400).json({

                message: "Invalid Email"
            });
        }


        const isMatch = await bcrypt.compare(

            password,
            user.password
        );


        if(!isMatch){

            return res.status(400).json({

                message: "Invalid Password"
            });
        }


        res.status(200).json({

            message: "Login Successful ❤️",
            user
        });

    }catch(error){

        res.status(500).json({

            message: error.message
        });
    }
};




// ================= EXPORTS =================

module.exports = {

    registerUser,
    loginUser
};