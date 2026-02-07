var tasks = [];

var taskInput = document.getElementById("taskInput");
var dateInput = document.getElementById("dateInput");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");
var filterSelect = document.getElementById("filterSelect");
var deleteAllBtn = document.getElementById("deleteAllBtn");
var emptyMessage = document.getElementById("emptyMessage");

function generateId() {
    return Date.now();
}

function addTask() {
    var taskText = taskInput.value.trim();
    var taskDate = dateInput.value;
    
    if (taskText === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }
    
    if (taskDate === "") {
        alert("Tanggal harus diisi!");
        return;
    }
    
    var newTask = {
        id: generateId(),
        text: taskText,
        date: taskDate,
        selesai: false
    };
    
    tasks.push(newTask);
    saveToStorage();
    renderTasks();
    
    taskInput.value = "";
    dateInput.value = "";
}

function deleteTask(id) {
    var newTasks = [];
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id !== id) {
            newTasks.push(tasks[i]);
        }
    }
    tasks = newTasks;
    saveToStorage();
    renderTasks();
}

function toggleStatus(id) {
    for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].selesai = !tasks[i].selesai;
        }
    }
    saveToStorage();
    renderTasks();
}

function deleteAll() {
    if (tasks.length === 0) {
        alert("Tidak ada tugas untuk dihapus!");
        return;
    }
    
    var konfirmasi = confirm("Yakin ingin menghapus semua tugas?");
    if (konfirmasi) {
        tasks = [];
        saveToStorage();
        renderTasks();
    }
}

function filterTasks() {
    var filterValue = filterSelect.value;
    var filteredTasks = [];
    
    if (filterValue === "semua") {
        filteredTasks = tasks;
    } else if (filterValue === "selesai") {
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].selesai === true) {
                filteredTasks.push(tasks[i]);
            }
        }
    } else if (filterValue === "belum") {
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].selesai === false) {
                filteredTasks.push(tasks[i]);
            }
        }
    }
    
    return filteredTasks;
}

function formatDate(dateString) {
    var date = new Date(dateString);
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
    
    if (day < 10) {
        day = "0" + day;
    }
    if (month < 10) {
        month = "0" + month;
    }
    
    return day + "/" + month + "/" + year;
}

function renderTasks() {
    taskList.innerHTML = "";
    var filteredTasks = filterTasks();
    
    if (filteredTasks.length === 0) {
        emptyMessage.classList.remove("hidden");
    } else {
        emptyMessage.classList.add("hidden");
    }
    
    for (var i = 0; i < filteredTasks.length; i++) {
        var task = filteredTasks[i];
        var row = document.createElement("tr");
        
        var textClass = "";
        if (task.selesai) {
            textClass = "task-selesai";
        }
        
        var statusClass = "";
        var statusText = "";
        if (task.selesai) {
            statusClass = "status-btn status-selesai";
            statusText = "Selesai";
        } else {
            statusClass = "status-btn status-belum";
            statusText = "Belum";
        }
        
        row.innerHTML = "<td class='" + textClass + "'>" + task.text + "</td>" +
                        "<td>" + formatDate(task.date) + "</td>" +
                        "<td><button class='" + statusClass + "' onclick='toggleStatus(" + task.id + ")'>" + statusText + "</button></td>" +
                        "<td><button class='delete-btn' onclick='deleteTask(" + task.id + ")'>Hapus</button></td>";
        
        taskList.appendChild(row);
    }
}

function saveToStorage() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function loadFromStorage() {
    var savedTasks = localStorage.getItem("todoTasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

filterSelect.addEventListener("change", renderTasks);

deleteAllBtn.addEventListener("click", deleteAll);

loadFromStorage();
renderTasks();
