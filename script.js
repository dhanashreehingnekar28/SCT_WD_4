 let tasks = [];

document.getElementById("addTaskBtn").addEventListener("click", addTask);
document.getElementById("finishBtn").addEventListener("click", finishAdding);
document.getElementById("downloadBtn").addEventListener("click", downloadTasks);

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDateTime = document.getElementById("taskDateTime");

  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  // Format date as DD-MM-YYYY
  let dueDate = taskDateTime.value;
  if (dueDate) {
    const parts = dueDate.split("-");
    dueDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
  } else {
    dueDate = "No date";
  }

  const task = {
    text: taskInput.value,
    dueDate: dueDate
  };

  tasks.push(task);
  renderTask(task);

  taskInput.value = "";
  taskDateTime.value = "";
}

function renderTask(task) {
  const li = document.createElement("li");
  li.innerHTML = `<span>${task.text} - <small>Due: ${task.dueDate}</small></span>`;

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.onclick = function () {
    const newText = prompt("Edit your task:", task.text);
    const newDate = prompt("Edit due date (DD-MM-YYYY):", task.dueDate);
    if (newText) task.text = newText;
    if (newDate) task.dueDate = newDate;
    li.querySelector("span").innerHTML = `${task.text} - <small>Due: ${task.dueDate}</small>`;
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    document.getElementById("taskList").removeChild(li);
    tasks = tasks.filter(t => t !== task);
  };

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
}

function finishAdding() {
  document.getElementById("addTaskBtn").disabled = true;
  document.getElementById("taskInput").disabled = true;
  document.getElementById("taskDateTime").disabled = true;
}

function downloadTasks() {
  if (tasks.length === 0) {
    alert("No tasks to download!");
    return;
  }

  const data = tasks.map(t => `${t.text} - Due: ${t.dueDate}`).join("\n");
  const blob = new Blob([data], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "tasks.txt";
  link.click();
}