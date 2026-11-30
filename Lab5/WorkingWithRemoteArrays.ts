let todos = [
  { id: 1, title: "Task 1", completed: false, discription: ""},
  { id: 2, title: "Task 2", completed: true },
  { id: 3, title: "Task 3", completed: false },
  { id: 4, title: "Task 4", completed: true },
];
export default function WorkingWithRemoteArrays(app) {

  const getTodoById = (req, res) => {
  const { id } = req.params;
  const todo = todos.find((t) => t.id === parseInt(id));
  todo === undefined ? res.send(`no todo with id: ${id}`) : res.json(todo);
  };
  const getTodos = (req, res) => {
  const { completed } = req.query;
  if (completed !== undefined) {
    const completedBool = completed === "true";
    res.json(todos.filter((t) => t.completed === completedBool));
    return;
  }
  res.json(todos);
  };
  const createNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
    };
    todos.push(newTodo);
    res.json(todos);
  };
  const removeTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    todos.splice(todoIndex, 1);
    res.json(todos);
  };
  const updateTodoTitle = (req, res) => {
    const { id, newTitle } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo === undefined ? res.send(`no todo with id: ${id}`) : todo.title = newTitle;
    res.json(todos);
  };
  const updateTodoCompleted = (req, res) => {
    const { id, newCompleted } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo === undefined ? res.send(`no todo with id: ${id}`) : todo.completed = newCompleted;
    res.json(todos);
  };
  const addTodoDiscription = (req, res) => {
    const { id, newDiscription } = req.params;
    let todo = todos.find((t) => t.id === parseInt(id));
    todo === undefined ? res.send(`no todo with id: ${id}`) : todo.discription = newDiscription;
    res.json(todos);
  };

  const postNewTodo = (req, res) => {
    const newTodo = { ...req.body, id: new Date().getTime() };
    todos.push(newTodo);
    res.json(newTodo);
  };

  const deleteTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    todos.splice(todoIndex, 1);
    res.sendStatus(200);
  };

  const updateTodo = (req, res) => {
    const { id } = req.params;
    todos = todos.map((t) => {
      if (t.id === parseInt(id)) {
        return { ...t, ...req.body };
      }
      return t;
    });
    res.sendStatus(200);
  };

  app.get("/lab5/todos/:id/discription/:newDiscription", addTodoDiscription);
  app.get("/lab5/todos/:id/completed/:newCompleted", updateTodoCompleted);
  app.get("/lab5/todos/:id/title/:newTitle", updateTodoTitle);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos", getTodos);
  app.get("/lab5/todos/:id", getTodoById);
  
  app.post("/lab5/todos", postNewTodo);
  app.delete("/lab5/todos/:id", deleteTodo);
  app.put("/lab5/todos/:id", updateTodo);
}