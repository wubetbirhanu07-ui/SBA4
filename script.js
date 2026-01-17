window.onload = function () {

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const taskName = document.getElementById("taskName");
  const taskCategory = document.getElementById("taskCategory");
  const taskDeadline = document.getElementById("taskDeadline");
  const taskStatus = document.getElementById("taskStatus");
  const taskList = document.getElementById("taskList");
  const addTaskBtn = document.getElementById("addTaskBtn");

  addTaskBtn.onclick = function () {
    addTask();
  };

  function addTask() {
    const name = taskName.value.trim();
    const category = taskCategory.value.trim();
    const deadline = taskDeadline.value;
    const status = taskStatus.value;

    if (name === "" || category === "" || deadline === "") {
      alert("Fill all fields");
      return;
    }

    const task = {
      id: Date.now(),
      name,
      category,
      deadline,
      status
    };

    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
  }

  function checkOverdue(task) {
    const today = new Date().toISOString().split("T")[0];
    if (task.deadline < today && task.status !== "Completed") {
      task.status = "Overdue";
    }
  }

  function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
      checkOverdue(task);

      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${task.name}</td>
        <td>${task.category}</td>
        <td>${task.deadline}</td>
        <td>${task.status}</td>
        <td>
          <select onchange="this.parentElement.parentElement.querySelector('.status').innerText=this.value">
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </td>
      `;

      taskList.appendChild(row);
    });
  }

  displayTasks();
};