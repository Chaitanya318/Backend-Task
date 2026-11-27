import express from "express";
import taskRouter from "./routes/task.routes.js";
import authRouter from "./routes/authRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/todo", taskRouter);
app.use("/api/auth", authRouter)

app.get("/",(req, res)=>{
    res.send("server...");
})

export default app;