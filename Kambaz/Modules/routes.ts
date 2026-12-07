import ModulesDao from "./dao";

export default function ModuleRoutes(app, db) {
  const dao = ModulesDao(db);

  app.get("/api/courses/:courseId/modules", (req, res) => {
    const modules = dao.findModulesForCourse(req.params.courseId);
    res.json(modules);
  });

  app.post("/api/courses/:courseId/modules", (req, res) => {
    const newModule = dao.createModule(req.params.courseId, req.body);
    res.json(newModule);
  });

  app.put("/api/courses/:courseId/modules/:moduleId", (req, res) => {
    const updatedModule = dao.updateModule(req.params.moduleId, req.body);
    res.json(updatedModule);
  });

  app.delete("/api/courses/:courseId/modules/:moduleId", (req, res) => {
    dao.deleteModule(req.params.moduleId);
    res.sendStatus(200);
  });
}
