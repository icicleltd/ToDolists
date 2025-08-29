function getStoredTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || {};
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskDate = document.getElementById("taskDate").value;
  let task = taskInput.value.trim();

  if (taskDate === "") {
    alert("Please select a date!");
    return;
  }
  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  let tasks = getStoredTasks();

  if (!tasks[taskDate]) {
    tasks[taskDate] = [];
  }
  tasks[taskDate].push(task);
  saveTasks(tasks);

  taskInput.value = "";
  loadTasks(taskDate);
}

function loadTasks(date) {
  let tasks = getStoredTasks();
  let taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (tasks[date]) {
    tasks[date].forEach((task, index) => {
      let li = document.createElement("li");
      li.textContent = task;

      let delBtn = document.createElement("button");
      delBtn.textContent = "❌";
      delBtn.onclick = function () {
        tasks[date].splice(index, 1);
        saveTasks(tasks);
        loadTasks(date);
      };

      li.appendChild(delBtn);
      taskList.appendChild(li);
    });
  }
}

function searchTasks() {
  let date = document.getElementById("taskDate").value;
  if (date === "") {
    alert("Please select a date!");
    return;
  }
  loadTasks(date);
}
