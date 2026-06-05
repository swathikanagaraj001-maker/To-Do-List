let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(){

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if(currentFilter === "active"){
      return !task.completed;
    }

    else if(currentFilter === "completed"){
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach((task, index) => {

    const li = document.createElement("li");

    li.innerHTML = `

      <span class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>

      <div class="actions">

        <button onclick="toggleComplete(${index})">

          ${task.completed ? 'Undo' : 'Done'}

        </button>

        <button onclick="editTask(${index})">

          Edit

        </button>

        <button onclick="deleteTask(${index})">

          Delete

        </button>

      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask(){

  const taskInput = document.getElementById("taskInput");

  if(taskInput.value.trim() === ""){

    alert("Enter a task");

    return;
  }

  tasks.push({
    text: taskInput.value,
    completed:false
  });

  saveTasks();

  renderTasks();

  taskInput.value = "";
}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  renderTasks();
}

function editTask(index){

  const updatedTask = prompt("Edit task", tasks[index].text);

  if(updatedTask !== null){

    tasks[index].text = updatedTask;

    saveTasks();

    renderTasks();
  }
}

function toggleComplete(index){

  tasks[index].completed = !tasks[index].completed;

  saveTasks();

  renderTasks();
}

function filterTasks(filter){

  currentFilter = filter;

  renderTasks();
}

renderTasks();
