import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function AssignmentsDao() {

    function findCourseAssignments(courseId) {
        return model.find({course: courseId});
    }

    function findAssignmentById(aId) {
        return model.findById(aId);
    }

    function createAssignment(a) {
        const newAssignment = { ...a, _id: uuidv4() };
        return model.create(newAssignment);
    }

    function deleteAssignment(assignmentId) {
        return model.deleteOne({ _id: assignmentId });
    }

    function updateAssignment(assignmentId, assignmentUpdates) {
        return model.updateOne({ _id: assignmentId }, { $set: assignmentUpdates });
    }



    return {
        findCourseAssignments,
        createAssignment,
        deleteAssignment,
        updateAssignment,
        findAssignmentById,
    };
}