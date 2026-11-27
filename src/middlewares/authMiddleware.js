import jwt from "jsonwebtoken"
import blacklistTokenModel from "../models/blackListToken.mosel.js";

const authMiddleware = async(req, res, next) => {
    const token = req.cookies.token;

    if(!token){
        res.status(400).json({message: "Login First"});
    }
    const blacklistToken = await blacklistTokenModel.findOne({token});

    if(blacklistToken){
        res.status(400).json({message: "Token is blacklisted"})
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        res.status(500).json({message: "server problem"})
    }
}

export default authMiddleware;