// Function to load tasks from local storage 

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = ""; // clear existing task
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<span> ${task} </span>
        <button onclick = "deleteTask(${index})"> Delete </button>`;
        taskList.appendChild(li);
    });
}
    //Function to add a task 

    function addTask() {
        const taskInput = document.getElementById('task-input');
        const task = taskInput.value.trim();
        if (task) {
            const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
            tasks.push(task);
            localStorage.setItem('tasks', JSON.stringify(tasks));
            loadTasks();

            taskInput.value = ""; //Clear input after adding
            
        }
    }


    // Function to delete a task 

    function deleteTask(index) {
        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        tasks.splice(index, 1);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        loadTasks();
    }

    // EventListener for the add task button 

    document.getElementById('add-task-btn').addEventListener('click', addTask);




// Load tasks when the page is loaded 

window.onload = loadTasks;