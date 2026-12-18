import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const answerSchema = new mongoose.Schema({
    questionId: String,
    questionTitle: String,
    questionText: String,
    questionPoints: Number,
    selectedChoice: String,
    textAnswer: String,
    booleanAnswer: Boolean,
    correctAnswers: { type: [String], default: [] },
    isCorrect: Boolean,
    pointsEarned: Number,
}, { _id: false });

const attemptSchema = new mongoose.Schema({
    _id: { type: String, default: uuidv4 },
    quiz: String,
    student: String,
    attemptNumber: Number,
    submittedAt: { type: Date, default: Date.now },
    score: Number,
    totalPoints: Number,
    answers: { type: [answerSchema], default: [] },
}, { collection: "quizAttempts" });

export default attemptSchema;
