const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");
const totalTasksSpan = document.getElementById("totalTasks");
const activeTasksSpan = document.getElementById("activeTasks");
const completedTasksSpan = document.getElementById("completedTasks");

// check input
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    const newTask = createTaskElement(taskText);
    taskList.appendChild(newTask);
    taskInput.value = "";
    updateStats();
  }
}

// create tasks in HTML
function createTaskElement(text) {
  const listItem = document.createElement("li");
  listItem.classList.add("task-item");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => toggleTaskState(listItem));

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => removeTask(listItem));

  listItem.appendChild(checkbox);
  listItem.appendChild(span);
  listItem.appendChild(deleteBtn);

  return listItem;
}

// put a filter on tasks
function applyFilter(filterType) {
  const allTasks = taskList.querySelectorAll(".task-item");

  allTasks.forEach((task) => {
    const isCompleted = task.classList.contains("completed");

    switch (filterType) {
      case "all":
        task.style.display = "flex";
        break;
      case "active":
        task.style.display = isCompleted ? "none" : "flex";
        break;
      case "completed":
        task.style.display = isCompleted ? "flex" : "none";
        break;
      default:
        break;
    }
  });

  // update buttons state
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  document
    .querySelector(`.filter-btn[data-filter="${filterType}"]`)
    .classList.add("active");
}

// change task state
function toggleTaskState(listItem) {
  listItem.classList.toggle("completed");
  updateStats();
  applyFilter(document.querySelector(".filter-btn.active").dataset.filter);
}

//remove task
function removeTask(listItem) {
  listItem.remove();
  updateStats();
}

// update bottom states
function updateStats() {
  const allTasks = taskList.querySelectorAll(".task-item");
  const completedTasks = taskList.querySelectorAll(".task-item.completed");

  totalTasksSpan.textContent = allTasks.length;
  completedTasksSpan.textContent = completedTasks.length;
  activeTasksSpan.textContent = allTasks.length - completedTasks.length;
}

// Task Handler (Button Click)
addBtn.addEventListener("click", addTask);

// Task Handler (Enter Key Press in Input)
taskInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Filter Button Handlers
filterButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const filterType = event.target.dataset.filter;
    applyFilter(filterType);
  });
});

updateStats();

applyFilter("all");
