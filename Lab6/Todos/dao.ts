import TodoModel from "./model";
import { v4 as uuidv4 } from "uuid";

type TodoInput = {
  title?: string;
  done?: boolean;
};

export default function TodosDao() {
  const findAllTodos = () => TodoModel.find().lean();

  const findCompletedTodos = () => TodoModel.find({ done: true }).lean();

  const findTodoById = (id: string) => TodoModel.findById(id).lean();

  const createTodo = async (todo: TodoInput) => {
    const createdTodo = await TodoModel.create({
      _id: uuidv4(),
      title: todo.title ?? "",
      done: todo.done ?? false,
    });
    return createdTodo.toObject();
  };

  const updateTodo = (id: string, todo: TodoInput) =>
      TodoModel.findByIdAndUpdate(
          id,
          { $set: { title: todo.title, done: todo.done } },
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