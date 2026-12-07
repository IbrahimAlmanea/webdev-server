import ConnectionRoutes from "./Connection";
import TodosRoutes from "./Todos/routes";

export default function Lab6(app) {
    TodosRoutes(app);
    ConnectionRoutes(app);
}