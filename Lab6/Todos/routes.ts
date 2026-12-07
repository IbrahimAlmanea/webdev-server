import TodosDao from "./dao";

export default function TodosRoutes(app) {
  const dao = TodosDao();

  app.get("/lab6/todos", async (req, res) => {
    res.json(await dao.findAllTodos());
  });

  app.get("/lab6/todos/completed", async (req, res) => {
    res.json(await dao.findCompletedTodos());
  });

  app.get("/lab6/todos/:id", async (req, res) => {
    res.json(await dao.findTodoById(Number(req.params.id)));
  });

  app.post("/lab6/todos", async (req, res) => {
    res.json(await dao.createTodo(req.body));
  });

  app.put("/lab6/todos/:id", async (req, res) => {
    res.json(await dao.updateTodo(Number(req.params.id), req.body));
  });

  app.delete("/lab6/todos/:id", async (req, res) => {
    res.json(await dao.deleteTodo(Number(req.params.id)));
  });
}