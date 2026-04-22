// Load data from localStorage on start
document.addEventListener("DOMContentLoaded", loadTasks);

function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
    ev.preventDefault();
    const data = ev.dataTransfer.getData("text");
    const taskElement = document.getElementById(data);
    const dropTarget = ev.target.closest('.column').querySelector('.task-list');
    
    if (dropTarget) {
        dropTarget.appendChild(taskElement);
        saveTasks(); // Save state after moving
    }
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim() === "") return;

    const taskId = "task-" + Date.now();
    createTaskElement(input.value, 'to-do', taskId);
    input.value = "";
    saveTasks();
}

function createTaskElement(text, columnId, taskId) {
    const task = document.createElement('div');
    task.className = 'task-card';
    task.id = taskId;
    task.draggable = true;
    task.ondragstart = drag;

    task.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn" onclick="deleteTask('${taskId}')">X</button>
    `;

    document.getElementById(columnId).querySelector('.task-list').appendChild(task);
}

function deleteTask(taskId) {
    document.getElementById(taskId).remove();
    saveTasks();
}

// --- localStorage Functions ---

function saveTasks() {
    const boardState = {
        'to-do': [],
        'doing': [],
        'done': []
    };

    document.querySelectorAll('.column').forEach(col => {
        const colId = col.id;
        col.querySelectorAll('.task-card span').forEach(task => {
            boardState[colId].push(task.innerText);
        });
    });

    localStorage.setItem('kanbanTasks', JSON.stringify(boardState));
}

function loadTasks() {
    const saved = localStorage.getItem('kanbanTasks');
    if (!saved) return;

    const boardState = JSON.parse(saved);
    Object.keys(boardState).forEach(colId => {
        boardState[colId].forEach(taskText => {
            const taskId = "task-" + Math.random().toString(36).substr(2, 9);
            createTaskElement(taskText, colId, taskId);
        });
    });
}