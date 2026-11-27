import express from "express";
import { createTask, deleteTaskById, getAllTasks, getTaskById, updateTaskById } from "../controllers/task.controller.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const taskRouter = express.Router();

taskRouter.post("/tasks",authMiddleware, createTask);
taskRouter.get("/tasks",authMiddleware, getAllTasks);
taskRouter.get("/tasks/:id",authMiddleware, getTaskById);
taskRouter.put("/tasks/:id",authMiddleware, updateTaskById);
taskRouter.delete("/tasks/:id",authMiddleware, deleteTaskById);

export default taskRouter;