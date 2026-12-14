import AssignmentsDao from "./dao";

export default function AssignmentsRoutes(app) {

    const dao = AssignmentsDao();

    const findCourseAssignments = async (req, res) => {
        const { courseId } = req.params;
        const assignments = await dao.findCourseAssignments(courseId);
        res.send(assignments);
    };
    app.get("/api/courses/:courseId/assignments", findCourseAssignments);

    const findAssignmentById = async (req, res) => {
        const assignment = await dao.findAssignmentById(req.params.assignmentId);
        res.json(assignment);
    };
    app.get("/api/assignments/:assignmentId", findAssignmentById);


    const createAssignment = async (req, res) => {
        const { courseId } = req.params;
        const newAssignment = { ...req.body, course: courseId };
        const created = await dao.createAssignment(newAssignment);
        res.json(created);
    };
    app.post("/api/courses/:courseId/assignments", createAssignment);


    const deleteAssignment = async (req, res) => {
        const { assignmentId } = req.params;
        const status = await dao.deleteAssignment(assignmentId);
        res.send(status);
    };
    app.delete("/api/assignments/:assignmentId", deleteAssignment);


    const updateAssignment = async (req, res) => {
        const { assignmentId } = req.params;
        const assignmentUpdates = req.body;
        const status = await dao.updateAssignment(assignmentId, assignmentUpdates);
        res.send(status);
    };
    app.put("/api/assignments/:assignmentId", updateAssignment);
}