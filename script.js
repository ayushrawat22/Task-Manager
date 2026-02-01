const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');
const noTasksMsg = document.getElementById('emptyMessage');
const filterButtons = document.querySelectorAll('.filter-btn');
const totalEl = document.getElementById('totalCount');
const doneEl = document.getElementById('completedCount');
const pendingEl = document.getElementById('pendingCount');
//took help from gfg and stackoverflow whenever i was stuck

let taskData = [];

let activeFilter = 'all';

function clearList() {
  while (list.firstChild) {
    list.removeChild(list.firstChild);
  }
}//cleared the dom elements here

function refreshStats() {
  const total = taskData.length;
  const done = taskData.filter(t => t.completed).length;
  totalEl.textContent = total;
  doneEl.textContent = done;
  pendingEl.textContent = total - done;
}

function getFilteredData() {
  if (activeFilter === "pending") return taskData.filter(t => !t.completed);
  if (activeFilter === "completed") return taskData.filter(t => t.completed);
  return taskData;
}

function handleToggle(task) {
  task.completed = !task.completed;
  displayTasks();
}

function handleDelete(task) {
  const idx = taskData.findIndex(t => t.id === task.id);
  if (idx !== -1) taskData.splice(idx, 1);
  displayTasks();
}

function handleEdit(task, contentDiv, titleEl) {
  const inputField = document.createElement("input");
  inputField.type = "text";
  inputField.value = task.title;
  inputField.classList.add("task-edit-input");
  contentDiv.replaceChild(inputField, titleEl);
  inputField.focus();

  function save() {
    const val = inputField.value.trim();
    if (val) task.title = val;
    displayTasks();
  }

  inputField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") save();
  });
  inputField.addEventListener("blur", save);
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.classList.add("task-item");
  if (task.completed) li.classList.add("task-item--completed");

  const checkBox = document.createElement("div");
  checkBox.classList.add("task-item__checkbox");
  if (task.completed) {
    checkBox.classList.add("task-item__checkbox--checked");
    checkBox.textContent = "✓";
  }
  checkBox.addEventListener("click", () => handleToggle(task));

  const contentDiv = document.createElement("div");
  contentDiv.classList.add("task-item__content");

  const titleEl = document.createElement("p");
  titleEl.classList.add("task-item__title");
  titleEl.textContent = task.title;

  contentDiv.appendChild(titleEl);

  const actionsDiv = document.createElement("div");
  actionsDiv.classList.add("task-item__actions");

  const editButton = document.createElement("button");
  editButton.classList.add("task-item__btn", "task-item__btn--edit");
  editButton.textContent = "Rename";
  editButton.addEventListener("click", () => handleEdit(task, contentDiv, titleEl));

  const deleteButton = document.createElement("button");
  deleteButton.classList.add("task-item__btn", "task-item__btn--delete");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => handleDelete(task));

  actionsDiv.appendChild(editButton);
  actionsDiv.appendChild(deleteButton);

  li.appendChild(checkBox);
  li.appendChild(contentDiv);
  li.appendChild(actionsDiv);

  return li;
}

function displayTasks() {
  clearList();
  const filtered = getFilteredData();

  if (filtered.length === 0) {
    noTasksMsg.classList.add('empty-message--show');
  } else {
    noTasksMsg.classList.remove('empty-message--show');
    filtered.forEach(task => {
      list.appendChild(createTaskElement(task));
    });
  }

  refreshStats();
}

function addTask(title) {
  taskData.unshift({
    id: Date.now(),   //this creates unique ids based on timestamp found this trick online
    title: title,
    completed: false
  });
  displayTasks();
}

function setFilter(filter) {
  activeFilter = filter;
  filterButtons.forEach(b => b.classList.remove("filter-btn--active"));
  filterButtons.forEach(b => {
    if (b.dataset.filter === filter) b.classList.add("filter-btn--active");
  });
  displayTasks();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = input.value.trim();
  if (val) {
    addTask(val);
    input.value = "";
  }
});

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

displayTasks();