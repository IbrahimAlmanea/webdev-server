import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const choiceSchema = new mongoose.Schema({
    _id: { type: String, default: uuidv4 },
    text: { type: String, required: true },
});

const questionSchema = new mongoose.Schema({
    _id: { type: String, default: uuidv4 },
    title: String,
    question: String,
    points: { type: Number, default: 0 },
    type: {
        type: String,
        enum: ["MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_BLANK"],
        default: "MULTIPLE_CHOICE",
    },
    choices: { type: [choiceSchema], default: [] },
    correctChoice: String,
    correctBoolean: Boolean,
    acceptedAnswers: { type: [String], default: [] },
});

const quizSchema = new mongoose.Schema({
    _id: { type: String, default: uuidv4 },
    course: String,
    title: { type: String, default: "New Quiz" },
    description: String,
    published: { type: Boolean, default: false },
    quizType: {
        type: String,
        enum: ["GRADED_QUIZ", "PRACTICE_QUIZ", "GRADED_SURVEY", "UNGRADED_SURVEY"],
        default: "GRADED_QUIZ",
    },
    assignmentGroup: {
        type: String,
        enum: ["QUIZZES", "EXAMS", "ASSIGNMENTS", "PROJECT"],
        default: "QUIZZES",
    },
    shuffleAnswers: { type: Boolean, default: true },
    timeLimit: { type: Number, default: 20 },
    multipleAttempts: { type: Boolean, default: false },
    howManyAttempts: { type: Number, default: 1 },
    showCorrectAnswers: { type: Boolean, default: false },
    showCorrectAnswersAt: Date,
    accessCode: { type: String, default: "" },
    oneQuestionAtATime: { type: Boolean, default: true },
    webcamRequired: { type: Boolean, default: false },
    lockQuestionsAfterAnswering: { type: Boolean, default: false },
    due: Date,
    available: Date,
    until: Date,
    questions: { type: [questionSchema], default: [] },
}, { collection: "quizzes" });

export default quizSchema;
