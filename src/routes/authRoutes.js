import express from "express";
import { getme, loginController, logout, registerController } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const authRouter = express.Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);


export default authRouter;