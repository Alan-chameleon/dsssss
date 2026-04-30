const todoListElement = document.getElementById("todo-list");
const titleInput = document.getElementById("todo-title");
const descInput = document.getElementById("todo-desc");
const addButton = document.getElementById("add-button");

const todos = [
  { title: "todo1", description: "這是 todo1 的描述。", completed: false },
  { title: "todo2", description: "這是 todo2 的描述。", completed: false },
];

function renderTodos() {
  todoListElement.innerHTML = "";

  todos.forEach((todo, index) => {
    const card = document.createElement("article");
    card.className = "todo-card";

    const summary = document.createElement("div");
    summary.className = "todo-summary";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("click", (event) => {
      event.stopPropagation();
      todo.completed = checkbox.checked;
    });

    const title = document.createElement("div");
    title.className = "todo-title";
    title.textContent = todo.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "刪除";
    deleteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      todos.splice(index, 1);
      renderTodos();
    });

    summary.appendChild(checkbox);
    summary.appendChild(title);
    summary.appendChild(deleteButton);
    card.appendChild(summary);

    const description = document.createElement("div");
    description.className = "todo-description";
    description.textContent = todo.description || "";
    if (!todo.description) {
      description.classList.add("empty");
    }
    card.appendChild(description);

    summary.addEventListener("click", () => {
      card.classList.toggle("expanded");
    });

    todoListElement.appendChild(card);
  });
}

function addTodo() {
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) {
    titleInput.focus();
    return;
  }

  todos.push({ title, description, completed: false });
  titleInput.value = "";
  descInput.value = "";
  renderTodos();
}

addButton.addEventListener("click", addTodo);

[titleInput, descInput].forEach((element) => {
  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target === titleInput) {
      event.preventDefault();
      addTodo();
    }
  });
});

renderTodos();
