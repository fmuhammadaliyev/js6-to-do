import { uiChanger } from "./ui-changer.js";

export let todo = JSON.parse(localStorage.getItem("todo")) || [];

export function changeTodo(newTodo) {
  todo = newTodo;
  uiChanger(todo);
  localStorage.setItem("todo", JSON.stringify(todo));
}
