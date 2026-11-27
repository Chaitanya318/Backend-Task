import express from "express";
import taskRouter from "./routes/task.routes.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/todo", taskRouter);
app.use("/api/auth", authRouter)

app.get("/",(req, res)=>{
    res.send("server...");
})

export default app;