const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Function to add a new task
function addTask() {
    if (inputBox.value === '') {
        alert("Please write something!");
    } else {
        let li = document.createElement("li");
        li.textContent = inputBox.value;

        // --- Create Edit button ---
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");
        editBtn.onclick = function () {
            editTask(li);
        };

        // --- Create Delete button ---
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Remove";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.onclick = function () {
            li.remove();
        };

        // Add buttons to list item
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        // Add list item to list container
        listContainer.appendChild(li);
    }
    inputBox.value = '';
}

// Function to edit a task
function editTask(li) {
    let currentText = li.firstChild.textContent;
    let newText = prompt("Edit your task:", currentText);
    if (newText !== null && newText.trim() !== "") {
        li.firstChild.textContent = newText;
    }
}


