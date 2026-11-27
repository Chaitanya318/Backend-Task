import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import blacklistTokenModel from "../models/blackListToken.mosel.js";

const registerController = async(req, res) => {
    try {
       const { name, email, password} = req.body;
       
       const isAlreadyExist = await userModel.findOne({email});

       if(isAlreadyExist){
        res.status(400).json({message: "User is Already Exist Please Login"});
       }

       const hashPassword = await bcrypt.hash(password, 10);

       const user = await userModel.create({
        name: name,
        email: email,
        password: hashPassword
       })

       const token = await jwt.sign({userId: user._id, email: user.email},  process.env.JWT_SECRET);

       res.cookie("token", token);

       res.status(201).json({
        message: "User created successfully",
        user: {
            name: user.name,
            email: user.email
        }
       })
    } catch (error) {
        res.status(400).json({message: "Problem", error: error.message});
    }
}

const loginController = async(req, res) => {
    try {
       const { email, password } = req.body;
       
       const user = await userModel.findOne({email});

       if(!user){
        res.status(404).json({message: "User not found, please register first"});
       }

       const passwordValid = await bcrypt.compare(password, user.password);

       if(!passwordValid){
         res.status(400).json({message: "Invalid Credentials"});
       }

       const token = await jwt.sign({userId: user._id, email: user.email}, process.env.JWT_SECRET);

       res.cookie("token", token)

       res.status(200).json({
        message: "Login Successfull",
        user: {
            name: user.name,
            email: user.email
        }
       })
    } catch (error) {
        res.status(400).json({message: "Problem", error: error.message});
    }
}

const getme = async (req, res) => {
    try {
        const user = await userModel.findById(req.user.userId);

        res.status(200).json({
            message: "User fetch",
            user: {
                name: user.name,
                email: user.email
            }
        })
    } catch (error) {
        res.status(400).json({message: "Problem", error: error.message});
        
    }
}


const logout = async (req, res) => {
    try {  

      const token = req.cookies.token;

      await blacklistTokenModel.create({
        token
      });
      
      res.clearCookie("token");
      
      res.status(200).json({message: "logout successful"});
    } catch (error) {
        res.status(400).json({message: "Problem", error: error.message});
    }
}
export { registerController, loginController, getme, logout};
