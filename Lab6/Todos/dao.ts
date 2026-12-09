import TodoModel from "./model";
import { v4 as uuidv4 } from "uuid";

type TodoInput = {
  title?: string;
  description?: string;
  completed?: boolean;
};

export default function TodosDao() {
  const findAllTodos = () => TodoModel.find().lean();

  const findCompletedTodos = () => TodoModel.find({ completed: true }).lean();

  const findTodoById = (id: string) => TodoModel.findById(id).lean();

  const createTodo = async (todo: TodoInput) => {
    const createdTodo = await TodoModel.create({
      _id: uuidv4(),
      title: todo.title ?? "",
      description: todo.description ?? "",
      completed: todo.completed ?? false,
    });
    return createdTodo.toObject();
  };

  const updateTodo = (id: string, todo: TodoInput) =>
      TodoModel.findByIdAndUpdate(
          id,
          { $set: { title: todo.title, description: todo.description, completed: todo.completed } },
          { returnDocument: "after" },
      ).lean();

  const deleteTodo = (id: string) => TodoModel.findByIdAndDelete(id).lean();

  return {
    findAllTodos,
    findCompletedTodos,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}