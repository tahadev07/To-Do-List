let todos = JSON.parse(localStorage.getItem("todos")) || [];

let editIndex = null;

let currentFilter = "all";

const saveToStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const add = () => {
  const titleInput = document.getElementById("title");
  const descInput = document.getElementById("desc");
  const addBtn = document.querySelector(".add");

  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (!title) return;

  if (editIndex !== null) { 
    todos[editIndex].title = title;
    todos[editIndex].desc = desc;
    editIndex = null;
    addBtn.textContent = "Add";
  } else {
    todos.push({
      title: title,
      desc: desc,
      status: false,
    });
  }

  titleInput.value = "";
  descInput.value = "";

  saveToStorage();
  render();
};

const editTodo = (index) => {
  document.getElementById("title").value = todos[index].title;
  document.getElementById("desc").value = todos[index].desc;
  document.querySelector(".add").textContent = "Update";
  editIndex = index;
  document.getElementById("title").focus();
};

const remove = (index) => {
  todos.splice(index, 1);

  if (editIndex === index) {
    editIndex = null;
    document.getElementById("title").value = "";
    document.getElementById("desc").value = "";
    document.querySelector(".add").textContent = "Add";
  } else if (editIndex !== null && index < editIndex) {
    editIndex--;
  }

  saveToStorage();
  render();
};

function toggleStatus(index) {
  todos[index].status = !todos[index].status;
  saveToStorage();
  render();
}

const setFilter = (filter, btn) => {
  currentFilter = filter;
  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  render();
};

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  todos.forEach((todo, i) => {
    if (currentFilter === "active" && todo.status) return;
    if (currentFilter === "completed" && !todo.status) return;
    const li = document.createElement("li");
    const infoContainer = document.createElement("div");
    const titleSpan = document.createElement("span");
    const descSpan = document.createElement("span");
    const actions = document.createElement("div");
    const editBtn = document.createElement("button");
    const del = document.createElement("button");

    infoContainer.classList.add("todo-info");
    titleSpan.classList.add("todo-title");
    descSpan.classList.add("todo-desc");
    actions.classList.add("actions");
    editBtn.classList.add("edit-btn");
    del.classList.add("del-btn");

    titleSpan.textContent = todo.title;
    descSpan.textContent = todo.desc;
    editBtn.textContent = "✎";
    del.textContent = "✕";

    infoContainer.appendChild(titleSpan);
    if (todo.desc) {
      infoContainer.appendChild(descSpan);
    }

    editBtn.onclick = () => editTodo(i);
    del.onclick = () => remove(i);
    infoContainer.onclick = () => toggleStatus(i);

    if (todo.status) infoContainer.classList.add("done");

    actions.appendChild(editBtn);
    actions.appendChild(del);

    li.appendChild(infoContainer);
    li.appendChild(actions);

    list.appendChild(li);
  });
}

render(); 