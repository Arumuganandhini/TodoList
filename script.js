class LinkedListNode {
    constructor(task) {
        this.task = task;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    // Insert task at the beginning
    insert(task) {
        const newNode = new LinkedListNode(task);
        newNode.next = this.head;
        this.head = newNode;
    }

    // Delete task
    delete(task) {
        let current = this.head;
        let prev = null;

        while (current && current.task !== task) {
            prev = current;
            current = current.next;
        }

        if (!current) return; // Task not found

        if (prev === null) {
            this.head = current.next;
        } else {
            prev.next = current.next;
        }
    }

    // Edit task
    edit(oldTask, newTask) {
        let current = this.head;

        while (current && current.task !== oldTask) {
            current = current.next;
        }

        if (current) {
            current.task = newTask;
        }
    }

    // Display tasks
    display() {
        let tasks = [];
        let current = this.head;
        while (current) {
            tasks.push(current.task);
            current = current.next;
        }
        return tasks;
    }

    // Search for a task
    search(task) {
        let current = this.head;
        while (current) {
            if (current.task.toLowerCase().includes(task.toLowerCase())) {
                return current.task;  // Found task
            }
            current = current.next;
        }
        return null;  // Task not found
    }
}

const pendingList = new LinkedList();
const completedList = new LinkedList();

// Add task to pending list
function addTask() {
    const taskInput = document.getElementById("taskInput");
    const task = taskInput.value.trim();
    if (task) {
        pendingList.insert(task);
        displayPendingTasks();
        taskInput.value = "";
    }
}

// Complete task (move from pending to completed)
function completeTask(task) {
    pendingList.delete(task);
    completedList.insert(task);
    displayPendingTasks();
    displayCompletedTasks();
}

// Delete task (from either pending or completed)
function deleteTask(task, fromCompleted = false) {
    if (fromCompleted) {
        completedList.delete(task);
        displayCompletedTasks();
    } else {
        pendingList.delete(task);
        displayPendingTasks();
    }
}

// Edit task
function editTask(oldTask) {
    const newTask = prompt("Edit task", oldTask);
    if (newTask) {
        pendingList.edit(oldTask, newTask);
        displayPendingTasks();
    }
}

// Display pending tasks
function displayPendingTasks() {
    const pendingListEl = document.getElementById("pendingList");
    pendingListEl.innerHTML = '';  
    pendingList.display().forEach(task => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerHTML = `
            ${task}
            <button class="btn btn-success btn-sm" onclick="completeTask('${task}')">Complete</button>
            <button class="btn btn-warning btn-sm" onclick="editTask('${task}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteTask('${task}')">Delete</button>
        `;
        pendingListEl.appendChild(li);
    });
}

// Display completed tasks
function displayCompletedTasks() {
    const completedListEl = document.getElementById("completedList");
    completedListEl.innerHTML = ''; 
    completedList.display().forEach(task => {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.innerHTML = `
            ${task}
            <button class="btn btn-danger btn-sm" onclick="deleteTask('${task}', true)">Delete</button>
        `;
        completedListEl.appendChild(li);
    });
}

// Search for a task
function searchTask() {
    const searchTerm = document.getElementById("searchInput").value.trim();
    if (searchTerm) {
        let result = pendingList.search(searchTerm) || completedList.search(searchTerm);
        alert(result ? `Found: ${result}` : "Task not found");
    }
}
