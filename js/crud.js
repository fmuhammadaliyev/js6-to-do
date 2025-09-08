import { changeTodo, todo } from "./todo.js";

export function getTodo(id) {
  return todo.find((el) => el.id === id);
}

export function deleteTodo(id) {
  const result = todo.filter((el) => el.id != id);
  changeTodo(result);
}
export function editTodo(id, newTitle, newDescription) {
  const updated = todo.map((todo) =>
    todo.id == id
      ? {
          ...todo,
          title: newTitle ?? todo.title,
          description: newDescription ?? todo.description,
        }
      : todo
  );
}
changeTodo(updated);
