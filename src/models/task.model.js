import mongoose from "mongoose";

const taskModelSchema = new mongoose.Schema({
    title: { type: String, required: true},
    description: { type: String, required: true},
    completed: { type: Boolean, default: false}
},{timestamps: true});

const taskModel = mongoose.model("task", taskModelSchema);

export default taskModel;

