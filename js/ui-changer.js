import { deleteTodo, editTodo } from "./crud.js";
import { elCardTemplate, elTodosContainer } from "./html-elements.js";

export function uiChanger(todo) {
  elTodosContainer.innerHTML = null;

  todo.forEach((element) => {
    const clone = elCardTemplate.cloneNode(true).content;

    const elTitle = clone.querySelector("h5");
    const elDescription = clone.querySelector("p");
    const elDeleteButton = clone.querySelector(".delete");
    const elEditButton = clone.querySelector(".edit");

    elTitle.innerText = element.title;
    elDescription.innerText = element.description;

    elDeleteButton.addEventListener("click", () => {
      deleteTodo(element.id);
    });
  });
}
