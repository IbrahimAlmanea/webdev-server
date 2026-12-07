import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
        _id: Number,
    title: String,
    done: Boolean,
    },
    { collection: "lab6-todos" });
export default todoSchema;