import taskModel from "../models/task.model.js";

// create task controller
export const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        const task = await taskModel.create({
            title: title,
            description: description
        })

        return res.status(201).json({message: "Task Created successfully", task: task});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Not created"});
    }
}

// retrive all task
export const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskModel.find();

        return res.status(200).json({message: "Task fetched successfully", task: tasks});
         
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Not fetched"});  
    }
}

// get task by its id
export const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await taskModel.findById(id);

        if(!task){
            return res.status(404).json({message: "Task not found"});
        }

        return res.status(200).json({message: "Task found", task: task})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Not fetched"}); 
    }
}

// update Task
export const updateTaskById = async(req, res) => {
    try {
        const {id} = req.params;

    const { title, description, completed } = req.body;

    if( title === undefined && description === undefined && completed === undefined){
        return res.status(400).json({message: "at least one field to update"})
    }

    const updateData = {};

        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (completed !== undefined) updateData.completed = completed;

  
        const updatedTask = await taskModel.findByIdAndUpdate(
            id,
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Not updated"}); 
    }
}

// delete task
export const deleteTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await taskModel.findByIdAndDelete(id);

        if(!deletedTask){
            return res.status(400).json({message: "Not deleted."})
        }

        return res.status(200).json({message: "task Deleted", deletedTask});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Not deleted"}); 
    }
}