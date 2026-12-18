import User from "../models/User.js";
import bcrpt from "bcryptjs";
import jwt from "jsonwebtoken";

//Registeration API
export const registerUser = async(req, res) => {
    try{
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                success : false,
                message : "Please provide name, email and password",
            });
        }

        const existingUser = await User.findOne({ email});

        if(existingUser){
            return res.status(409).json({
                success : false,
                message : "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const User = await User.create({
            name, 
            email,
            password : hashedPassword,
        });

        return res.status(201).json({
            success : true,
            message : "USer registered successfully",
            user : {
                id : user_id,
                name : user.name,
                email : user.email,
            },
        });


    }
    catch(error) {
        console.log("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during registration ",
        });
    }
};

//Login API
export const loginUser = async(req, res) => {
    try{
        //Get Email and password
        const {email, password} = req.body;
        
        //2. Validate input
        if(!email || !password){
            return res.status(400).json({
                success : false,
                message : "Please provide email and password",
            });
        }
        
        //3.Find user by email
        const user = await User.findOne({
            email: email.toLowerCase().trim(),
        });

        if(!user){
            return res.status(401).json({
                success : false,
                message: "Invalid email or password",
            });
        }

        //4.Compare entered password with hashed password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if(!isPasswordValid){
            return res.status(401).json({
                success : false,
                message: "Invalid email or password",
            });
        }

        //5.Generate JWT token
        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        //6. Send response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,

            },
        });
  
    } catch(error){
        console.log("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during login",
        });
    }
};
