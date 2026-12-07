import TodoModel from "./model";

type TodoInput = {
  title?: string;
  done?: boolean;
};

export default function TodosDao() {
  const findAllTodos = () => TodoModel.find().lean();

  const findCompletedTodos = () => TodoModel.find({ done: true }).lean();

  const findTodoById = (id: number) => TodoModel.findById(id).lean();

  const createTodo = async (todo: TodoInput) => {
    const latestTodo = await TodoModel.findOne().sort({ _id: -1 }).select("_id").lean();
    const createdTodo = await TodoModel.create({
      _id: (latestTodo?._id ?? 0) + 1,
      title: todo.title ?? "",
      done: todo.done ?? false,
    });
    return createdTodo.toObject();
  };

  const updateTodo = (id: number, todo: TodoInput) =>
    TodoModel.findByIdAndUpdate(
      id,
      { $set: { title: todo.title, done: todo.done } },
      { returnDocument: "after" },
    ).lean();

  const deleteTodo = (id: number) => TodoModel.findByIdAndDelete(id).lean();

  return {
    findAllTodos,
    findCompletedTodos,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}