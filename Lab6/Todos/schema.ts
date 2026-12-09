import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
        _id: String,
    title: String,
    done: Boolean,
    },
    { collection: "lab6-todos" });
export default todoSchema;