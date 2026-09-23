let todos = JSON.parse(localStorage.getItem("todos")) || [];

const saveToStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const add = () => {
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("desc").value.trim();

  if (!title) return;

  todos.push({
    title: title,
    desc: desc,
    status: false,
  });

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";

  saveToStorage();
  render();
};

const remove = (index) => {
  todos.splice(index, 1);
  saveToStorage();
  render();
};

function toggleStatus(index) {
  todos[index].status = !todos[index].status;
  saveToStorage();
  render();
}

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  todos.forEach((todo, i) => {
    const originalIndex = todos.indexOf(todo);

    const li = document.createElement("li");
    const infoContainer = document.createElement("div");
    const titleSpan = document.createElement("span");
    const descSpan = document.createElement("span");
    const del = document.createElement("button");

    infoContainer.classList.add("todo-info");
    titleSpan.classList.add("todo-title");
    descSpan.classList.add("todo-desc");
    del.classList.add("del-btn");

    titleSpan.textContent = todo.title;
    descSpan.textContent = todo.desc;
    del.textContent = "✕";

    infoContainer.appendChild(titleSpan);
    if (todo.desc) {
      infoContainer.appendChild(descSpan);
    }

    del.onclick = () => remove(originalIndex);
    infoContainer.onclick = () => toggleStatus(originalIndex);

    if (todo.status) infoContainer.classList.add("done");

    li.appendChild(infoContainer);
    li.appendChild(del);

    list.appendChild(li);
  });
}

render();
