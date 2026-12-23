const taskInput = document.querySelector(".input-field input"),
  enterTask = document.querySelector(".enter-btn"),
  filters = document.querySelectorAll(".filter span"),
  clearAll = document.querySelector(".clearbtn"),
  taskbox = document.querySelector(".task-box");
// getting localstorage todo list

// step 1
let todos = JSON.parse(localStorage.getItem("todo-list"));

enterTask.addEventListener("click", () => {
  let userTask = taskInput.value;
  if (userTask) {
    let taskinfo = { name: userTask, status: "pending" };

    if (!isEditable) {
      if (!todos) {
        todos = [];
      }
      todos.push(taskinfo);
    } else {
      isEditable = false;
      todos[editId].name = userTask;
    }
    taskInput.value = " ";
    localStorage.setItem("todo-list", JSON.stringify(todos));
    showtodolist("all");
  }
});

// step 2
function showtodolist(filter) {
  let litag = "";
  if (todos) {
    todos.forEach((todo, id) => {
      let iscompleted = todo.status == "completed" ? "checked" : " ";

      if (filter == todo.status || filter == "all") {
        litag += ` <li class="tasks">
                    <label for=${id}>
                        <input type="checkbox" class="check" onclick="updateStatus(this)" id="${id}" ${iscompleted}><span class="checkmark"></span>
                        <p class="${iscompleted}">${todo.name}</p>
                    </label>
                    <div class="setting">
                        <ul>
                            <li onclick='editTask(${id} , "${todo.name}")'><i class="fa-solid fa-pen-to-square"></i></li>
                            <li onclick='deletetask(${id} ,"${filter}")'><i class="fa-solid fa-trash-can"></i></li>
                        </ul>
                    </div>
                    </li> `;
      }
    });
  }
  taskbox.innerHTML = litag || `<span> You don't have any task </span>`;
}
showtodolist("all");

let editId;
let isEditable = false;

// step 3

function updateStatus(selectedtask) {
  let taskName = selectedtask.parentElement.lastElementChild;
  todos[selectedtask.id].status = "completed";
  if (selectedtask.checked) {
    taskName.classList.add("checked");
  } else {
    taskName.classList.remove("checked");
    todos[selectedtask.id].status = "pending";
  }
  localStorage.setItem("todo-list", JSON.stringify(todos));
}

// step 4
function deletetask(deleteId, filter) {
  todos.splice(deleteId, 1);
  localStorage.setItem("todo-list", JSON.stringify(todos));
  showtodolist(filter);
}

// step 5,
function editTask(taskid, taskName) {
  taskInput.value = taskName;
  isEditable = true;
  editId = taskid;
}

// step 6

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector("span.active").classList.remove("active");
    btn.classList.add("active");
    showtodolist(btn.id);
  });
});

// step 7

clearAll.addEventListener("click", () => {
  todos.splice(0, todos.length);
  localStorage.setItem("todo-list", JSON.stringify(todos));
  showtodolist("all");
});
