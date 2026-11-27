import express from "express";
import { createTask, deleteTaskById, getAllTasks, getTaskById, updateTaskById } from "../controllers/task.controller.js";

const taskRouter = express.Router();

taskRouter.post("/tasks", createTask);
taskRouter.get("/tasks", getAllTasks);
taskRouter.get("/tasks/:id", getTaskById);
taskRouter.put("/tasks/:id", updateTaskById);
taskRouter.delete("/tasks/:id", deleteTaskById);

export default taskRouter;