const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const dateDisplay = document.getElementById("date-display");
const clearBtn = document.getElementById("clear-all");

// Tampilkan tanggal hari ini
const options = { weekday: "long", day: "numeric", month: "long" };
dateDisplay.innerText = new Date().toLocaleDateString("id-ID", options);

let tasks = JSON.parse(localStorage.getItem("pro-tasks")) || [];

function renderTasks(filter = "all") {
    todoList.innerHTML = "";

    tasks.forEach((task, index) => {
        if (filter === "pending" && task.completed) return;
        if (filter === "completed" && !task.completed) return;

        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})">
            <span>${task.text}</span>
            <span class="delete-btn" onclick="deleteTask(${index})">×</span>
        `;
        todoList.appendChild(li);
    });
    localStorage.setItem("pro-tasks", JSON.stringify(tasks));
}

function addTask() {
    if (input.value.trim() === "") return;
    tasks.push({ text: input.value, completed: false });
    input.value = "";
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

clearBtn.onclick = () => {
    tasks = [];
    renderTasks();
};

// Logika Filter
document.querySelectorAll(".filter").forEach((btn) => {
    btn.onclick = () => {
        document.querySelector(".filter.active").classList.remove("active");
        btn.classList.add("active");
        renderTasks(btn.getAttribute("data-filter"));
    };
});

addBtn.onclick = addTask;
input.onkeypress = (e) => {
    if (e.key === "Enter") addTask();
};

renderTasks();