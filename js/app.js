import { uiChanger } from "./ui-changer.js";
import { todo } from "./todo.js";
import { addTodo } from "./crud.js";
import {
  elInputAdd,
  elInputDescAdd,
  elErrorTextInput,
  elAddButton,
} from "./html-elements.js";

uiChanger(todo);

elAddButton.addEventListener("click", () => {
  const title = elInputAdd.value.trim();
  const description = elInputDescAdd.value.trim();

  if (!title) {
    elErrorTextInput.innerText = "";
    setTimeout(() => {
      elErrorTextInput.innerText = "";
    }, 3000);
    return;
  }

  addTodo(title, description);
  elInputDescAdd.value = "";
  elInputAdd.value = "";
});
