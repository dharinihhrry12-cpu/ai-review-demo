const form = document.getElementById("form");   // the add form
const input = document.getElementById("task");  // the text box
const list = document.getElementById("list");   // the task list

form.addEventListener("submit", (event) => {
  event.preventDefault();                       // stop the page reloading
  const text = input.value.trim();              // remove extra spaces
  if (text === "") return;                      // ignore empty tasks

  const item = document.createElement("li");
  item.textContent = text;                      // textContent is safe from XSS
  item.addEventListener("click", () => item.remove()); // click to delete
  list.appendChild(item);
  input.value = "";                             // clear the box
});
