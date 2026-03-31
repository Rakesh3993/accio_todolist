let today = [];
let future = [];
let completed = [];

let todayContainer = document.getElementById("today");
let futureContainer = document.getElementById("future");
let completeContainer = document.getElementById("completed");

let item = document.getElementById("item_name");
let date = document.getElementById("date");
let main_btn = document.getElementById("add_btn");
let priority = document.getElementById("priority");

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function sortByPriority(task) {
    return task.sort((a,b) => {
        const priority_order = {High:3, Medium:2, Low:1};
        return priority_order[b.itemPriority] - priority_order[a.itemPriority];
    })
}

function updateLocalStorage() {
    let todoList = today.concat(future).concat(completed);
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

window.addEventListener("load",  () => {
    getFromLocalStorage();
    renderTodo();
})

function getFromLocalStorage() {
    let localData = localStorage.getItem("todoList");
    if (localData) {
        let currentDate = new Date();
        currentDate.setHours(0,0,0,0);
        let storedData = JSON.parse(localData);
        storedData.map((item) => {
            let itemDate = new Date(item.itemDate);
            itemDate.setHours(0,0,0,0);
            if(!item.isCompleted && itemDate.getTime() === currentDate.getTime()) {
                today.push(item);
            } else if(!item.isCompleted && itemDate.getTime() > currentDate.getTime()) {
                future.push(item);
            } else if(item.isCompleted) {
                completed.push(item);
            }
        });
    }
    console.log(completed);
}

main_btn.addEventListener("click", () => {
    let itemName = capitalize(item.value);
    let itemDate = new Date(date.value);
    let itemPriority = capitalize(priority.value);

    let id = "id" + Math.random().toString(36).slice(2);

    let newDate = new Date();
    newDate.setHours(0,0,0,0);
    itemDate.setHours(0,0,0,0);


    if(itemName === "" || date.value === "" || itemPriority === ""){
        alert("Please input the following filed");
        return;
    } else if(newDate.getTime() === itemDate.getTime()) {
        today.push({
            id: id,
            itemName: itemName,
            itemDate: itemDate,
            itemPriority: itemPriority,
            isCompleted: false
        });
    } else if(newDate.getTime() < itemDate.getTime()) {
        future.push({
            id: id,
            itemName: itemName,
            itemDate: itemDate,
            itemPriority: itemPriority,
            isCompleted: false
        });
    } else {
        alert("Please input a valid date");
    }
    renderTodo();
    updateLocalStorage();
    console.log(localStorage.getItem("todoList"));
    item.value = "";
    date.value = "";
    priority.value = "";
});

function renderTodo() {

    let todaySorted = sortByPriority(today);
    let futureSorted = sortByPriority(future);
    let completedSorted = sortByPriority(completed);


    if(todaySorted.length > 0) {
        todayContainer.innerHTML =
        todaySorted.map((item, index) => {
          return  `<div class="today_todo_list">
                <p>${index+1}. ${item.itemName}</p>
                <p>${formateDate(item.itemDate)}</p>
                <p>Priority: ${item.itemPriority}</p>
                <div class="img_container">
                    <button class="complete_btn" onclick="taskCompleted('${item.id}')">
                        <i class="fa-regular fa-circle-check"></i>
                    </button>
                    <button class="delete_btn" onclick="handleDelete('${item.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>`;
        }).join("");
    } else {
        todayContainer.innerHTML = "<span class='noTask'>No task for today.</span>";
    }

    if(futureSorted.length > 0) {
        futureContainer.innerHTML =
        futureSorted.map((item, index) => {
          return  `<div class="future_todo_list">
                <p>${index+1}. ${item.itemName}</p>
                <p>${formateDate(item.itemDate)}</p>
                <p>Priority: ${item.itemPriority}</p>
                <div class="img_container">
                    <button class="complete_btn" onclick="taskCompleted('${item.id}')">
                        <i class="fa-regular fa-circle-check"></i>
                    </button>
                    <button class="delete_btn" onclick="handleDelete('${item.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>`;
        }).join("");
    } else {
        futureContainer.innerHTML = "<span class='noTask'>No task for future.</span>";
    }

    if(completed.length > 0) {
        completeContainer.innerHTML =
        completedSorted.map((item, index) => {
          return  `<div class="completed_todo_list">
                <p>${index+1}. ${item.itemName}</p>
                <p>${formateDate(item.itemDate)}</p>
                <p>Priority: ${item.itemPriority}</p>
                <div class="img_container">
                    <button class="completed_trash_btn" onclick="handleDelete('${item.id}')">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>`;
        }).join("");
    } else {
        completeContainer.innerHTML = "<span class='noTask'>No task for completed.</span>";
    }
}

function handleDelete(id) {
    console.log("delete clicked");
    let resultData = JSON.parse(localStorage.getItem("todoList")) || [];
    let filteredData = resultData.filter(item => {
       return item.id !== id;
    })
    localStorage.setItem("todoList", JSON.stringify(filteredData));

    today = [];
    future=[];
    completed=[];
    getFromLocalStorage();
    renderTodo();
    console.log(completed);
}

function taskCompleted(id) {
    let resultData = JSON.parse(localStorage.getItem("todoList"));
    let filteredData = resultData.map(task => {
        if(task.id === id) {
            task.isCompleted = true;
        }
        return task;
    });

    localStorage.setItem("todoList", JSON.stringify(filteredData));
    today = [];
    future = [];
    completed = [];

    getFromLocalStorage();
    renderTodo();
}

function formateDate(dateString) {
    let date = new Date(dateString);
    return date.toLocaleDateString("en-IN");
}

