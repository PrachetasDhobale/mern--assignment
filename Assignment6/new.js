
let tasks = [
    { name: "Learn HTML", completed: true },
    { name: "Practice CSS", completed: true },
    { name: "Build JavaScript Projects", completed: false },
    { name: "Revise DOM Manipulation", completed: false }
];

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task";

        if (task.completed) {
            li.classList.add("completed-task");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            displayTasks();
        });

        const span = document.createElement("span");
        span.innerText = task.name;

        const deleteButton = document.createElement("button");
        deleteButton.innerText = "▤";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    document.getElementById("totalTasks").innerText = tasks.length;

    document.getElementById("completedTasks").innerText =
        tasks.filter(task => task.completed).length;
}

function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";
    displayTasks();
}

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

displayTasks();
