import mongoose from "mongoose";
import attemptSchema from "./attemptSchema";

const model = mongoose.model("QuizAttemptModel", attemptSchema);
export default model;
