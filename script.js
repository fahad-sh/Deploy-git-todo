const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") return alert("Please enter a task");

    const li = document.createElement("li");
    li.innerHTML = `${text} <span onclick="this.parentElement.remove()">❌</span>`;

    taskList.appendChild(li);
    taskInput.value = "";
}
