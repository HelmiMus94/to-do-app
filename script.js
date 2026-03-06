const taskInput = document.getElementById("task-input");
const addButton = document.getElementById("add-button");
const taskList = document.getElementById("task-list");
let tasks = [];

function addTask() {
  //addButton.addEventListener("click", function () {
  const taskValue = taskInput.value;
  const newTask = document.createElement("li");
  const taskText = document.createTextNode(taskValue);
  newTask.appendChild(taskText);
  taskList.appendChild(newTask);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  tasks.push(taskValue);
  taskInput.value = "";
}

addButton.addEventListener("click", function () {
  addTask();
});
taskInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
