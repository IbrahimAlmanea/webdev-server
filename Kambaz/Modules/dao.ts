import { v4 as uuidv4 } from "uuid";

export default function ModulesDao(db) {
  function findModulesForCourse(courseId) {
    return db.modules.filter((module) => module.course === courseId);
  }

  function createModule(courseId, module) {
    const newModule = {
      ...module,
      _id: uuidv4(),
      course: courseId,
      description: module.description ?? "",
      lessons: module.lessons ?? [],
    };
    db.modules = [...db.modules, newModule];
    return newModule;
  }

  function findModuleById(moduleId) {
    return db.modules.find((module) => module._id === moduleId);
  }

  function updateModule(moduleId, moduleUpdates) {
    const module = findModuleById(moduleId);
    const { name, description, lessons } = moduleUpdates;
    if (name !== undefined) module.name = name;
    if (description !== undefined) module.description = description;
    if (lessons !== undefined) module.lessons = lessons;
    return module;
  }

  function deleteModule(moduleId) {
    const module = findModuleById(moduleId);
    db.modules = db.modules.filter((item) => item._id !== moduleId);
    return module;
  }

  return {
    findModulesForCourse,
    createModule,
    updateModule,
    deleteModule,
  };
}
