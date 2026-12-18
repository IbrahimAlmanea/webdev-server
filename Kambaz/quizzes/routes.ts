import QuizzesDao from "./dao";

export default function QuizzesRoutes(app) {
    const dao = QuizzesDao();

    const findQuizzesForCourse = async (req, res) => {
        const quizzes = await dao.findQuizzesForCourse(req.params.courseId);
        res.json(quizzes);
    };
    app.get("/api/courses/:courseId/quizzes", findQuizzesForCourse);

    const findQuizById = async (req, res) => {
        const quiz = await dao.findQuizById(req.params.quizId);
        res.json(quiz);
    };
    app.get("/api/quizzes/:quizId", findQuizById);

    const createQuiz = async (req, res) => {
        const quiz = await dao.createQuiz({ ...req.body, course: req.params.courseId });
        res.json(quiz);
    };
    app.post("/api/courses/:courseId/quizzes", createQuiz);

    const updateQuiz = async (req, res) => {
        const status = await dao.updateQuiz(req.params.quizId, req.body);
        res.send(status);
    };
    app.put("/api/quizzes/:quizId", updateQuiz);

    const deleteQuiz = async (req, res) => {
        const status = await dao.deleteQuiz(req.params.quizId);
        res.send(status);
    };
    app.delete("/api/quizzes/:quizId", deleteQuiz);

    const findLatestAttempt = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            res.sendStatus(401);
            return;
        }
        const attempt = await dao.findLatestAttempt(req.params.quizId, currentUser._id);
        res.json(attempt);
    };
    app.get("/api/quizzes/:quizId/attempts/latest", findLatestAttempt);

    const createAttempt = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            res.sendStatus(401);
            return;
        }

        const quiz = await dao.findQuizById(req.params.quizId);
        if (!quiz) {
            res.sendStatus(404);
            return;
        }
        const count = await dao.countAttempts(quiz._id, currentUser._id);
        const limit = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
        if (count >= limit) {
            res.status(403).json({ message: "No attempts remaining" });
            return;
        }

        const answers = quiz.questions.map((question) => {
            const answer = (req.body.answers || []).find((a) => a.questionId === question._id) || {};
            let isCorrect = false;
            let correctAnswers = [];
            if (question.type === "MULTIPLE_CHOICE") {
                isCorrect = answer.selectedChoice != null && answer.selectedChoice === question.correctChoice;
                correctAnswers = question.correctChoice == null ? [] : [question.correctChoice];
            } else if (question.type === "TRUE_FALSE") {
                isCorrect = answer.booleanAnswer != null && answer.booleanAnswer === question.correctBoolean;
                correctAnswers = question.correctBoolean == null ? [] : [String(question.correctBoolean)];
            } else if (question.type === "FILL_BLANK") {
                correctAnswers = question.acceptedAnswers;
                isCorrect = typeof answer.textAnswer === "string" && correctAnswers.some(
                    (correct) => correct.trim().toLowerCase() === answer.textAnswer.trim().toLowerCase()
                );
            }
            return {
                questionId: question._id,
                questionTitle: question.title,
                questionText: question.question,
                questionPoints: question.points,
                selectedChoice: answer.selectedChoice,
                textAnswer: answer.textAnswer,
                booleanAnswer: answer.booleanAnswer,
                correctAnswers,
                isCorrect,
                pointsEarned: isCorrect ? question.points : 0,
            };
        });
        const attempt = await dao.createAttempt({
            quiz: quiz._id,
            student: currentUser._id,
            attemptNumber: count + 1,
            answers,
            score: answers.reduce((total, answer) => total + answer.pointsEarned, 0),
            totalPoints: quiz.questions.reduce((total, question) => total + question.points, 0),
        });
        res.json(attempt);
    };
    app.post("/api/quizzes/:quizId/attempts", createAttempt);
}