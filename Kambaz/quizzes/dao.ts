import model from "./model";
import attemptModel from "./attemptModel";

export default function QuizzesDao() {
    function findQuizzesForCourse(courseId) {
        return model.find({ course: courseId });
    }

    function findQuizById(quizId) {
        return model.findById(quizId);
    }

    function createQuiz(quiz) {
        return model.create(quiz);
    }

    function updateQuiz(quizId, quizUpdates) {
        return model.updateOne({ _id: quizId }, { $set: quizUpdates });
    }

    function deleteQuiz(quizId) {
        return model.deleteOne({ _id: quizId });
    }

    function createAttempt(attempt) {
        return attemptModel.create(attempt);
    }

    function findLatestAttempt(quizId, studentId) {
        return attemptModel
            .findOne({ quiz: quizId, student: studentId })
            .sort({ submittedAt: -1, attemptNumber: -1 });
    }

    function countAttempts(quizId, studentId) {
        return attemptModel.countDocuments({ quiz: quizId, student: studentId });
    }

    return {
        findQuizzesForCourse,
        findQuizById,
        createQuiz,
        updateQuiz,
        deleteQuiz,
        createAttempt,
        findLatestAttempt,
        countAttempts,
    };
}