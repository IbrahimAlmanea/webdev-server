import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
        _id: String,
        title: String,
        description: String,
        completed: Boolean,
    },
    { collection: "lab6-todos" });
export default todoSchema;