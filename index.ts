import express from "express";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import ConnectionRoutes from "./Lab6/Connection";
import cors from "cors";
import db from "./Kambaz/Database";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModuleRoutes from "./Kambaz/Modules/routes";
import "dotenv/config";
import session from "express-session";
import mongoose from "mongoose";
import Lab6 from "./Lab6";
import AssignmentsRoutes from "./Kambaz/assignments/routes";
import QuizzesRoutes from "./Kambaz/quizzes/routes";


const CONNECTION_STRING =
    process.env.DATABASE_CONNECTION_STRING ||
    "mongodb://127.0.0.1:27017/kambaz";

const s = process.env.DATABASE_CONNECTION_STRING;
console.log("DB var:", s ? `set, length ${s.length}, starts with ${s.slice(0, 14)}` : "NOT SET");

await mongoose.connect(CONNECTION_STRING);

const app = express();

app.use(cors({
  credentials: true,
  origin: process.env.CLIENT_URL || "http://localhost:3000",
}));
const sessionOptions: session.SessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
  };
}
app.use(session(sessionOptions));
app.use(express.json());

app.use((req, res, next) => {
  console.log(
      `${new Date().toISOString()} ${req.method} ${req.originalUrl}`,
      "query:", JSON.stringify(req.query),
      "body:", JSON.stringify(req.body),
  );
  next();
});


UserRoutes(app);
CourseRoutes(app);
ModuleRoutes(app);
AssignmentsRoutes(app)
QuizzesRoutes(app)

Lab5(app);
Lab6(app);
Hello(app);

app.listen(process.env.PORT || 4000);