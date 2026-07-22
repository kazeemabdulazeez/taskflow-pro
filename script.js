//==================================
// Select Elements
//==================================

const menuItems = document.querySelectorAll(".menu-item");

const sections = document.querySelectorAll(".page-section");

const themeToggle = document.getElementById("themeToggle");

const themeToggleSettings =
    document.getElementById("themeToggleSettings");

const currentDate =
    document.getElementById("currentDate");

const loader =
    document.getElementById("loader");

const scrollTop =
    document.getElementById("scrollTop");

//==================================
// Task Elements
//==================================

const taskInput =
    document.getElementById("taskInput");

const category =
    document.getElementById("category");

const priority =
    document.getElementById("priority");

const dueDate =
    document.getElementById("dueDate");

const addTask =
    document.getElementById("addTask");

const taskList =
    document.getElementById("taskList");

const importantTaskList =
    document.getElementById("importantTaskList");

const todayTaskList =
    document.getElementById("todayTaskList");

const emptyState =
    document.getElementById("emptyState");

//==================================
// Dashboard
//==================================

const totalTasks =
    document.getElementById("totalTasks");

const completedTasks =
    document.getElementById("completedTasks");

const pendingTasks =
    document.getElementById("pendingTasks");

const progressPercent =
    document.getElementById("progressPercent");

const progressFill =
    document.getElementById("progressFill");

const progressText =
    document.getElementById("progressText");

const highPriorityCount =
    document.getElementById("highPriorityCount");

const todayCount =
    document.getElementById("todayCount");

const completedCount =
    document.getElementById("completedCount");

//==================================
// Search & Filters
//==================================

const searchTask =
    document.getElementById("searchTask");

const filterButtons =
    document.querySelectorAll(".filter-btn");

//==================================
// Settings
//==================================

const exportBtn =
    document.getElementById("exportTasks");

const importBtn =
    document.getElementById("importTasks");

const deleteAllBtn =
    document.getElementById("deleteAllTasks");

const clearCompleted =
    document.getElementById("clearCompleted");

//==================================
// Local Storage
//==================================

let tasks =
JSON.parse(
localStorage.getItem("taskflow_tasks")
) || [];

//==================================
// Current Date
//==================================

const today = new Date();

currentDate.textContent =
today.toLocaleDateString(
"en-US",
{
weekday:"long",
year:"numeric",
month:"long",
day:"numeric"
}
);

//==================================
// Theme
//==================================

function toggleTheme(){

document.body.classList.toggle("dark");

localStorage.setItem(

"taskflow_theme",

document.body.classList.contains("dark")
? "dark"
: "light"

);

}

if(

localStorage.getItem("taskflow_theme")
==="dark"

){

document.body.classList.add("dark");

}

themeToggle.onclick = toggleTheme;

themeToggleSettings.onclick =
toggleTheme;

//==================================
// Sidebar Navigation
//==================================

menuItems.forEach(item=>{

item.addEventListener("click",()=>{

menuItems.forEach(menu=>{

menu.classList.remove("active");

});

item.classList.add("active");

const page =
item.dataset.section;

sections.forEach(section=>{

section.classList.remove(
"active-section"
);

});

document.getElementById(

page + "Section"

).classList.add(
"active-section"
);

});

});

//==================================
// Save Tasks
//==================================

function saveTasks(){

    localStorage.setItem(

        "taskflow_tasks",

        JSON.stringify(tasks)

    );

}

//==================================
// Update Dashboard
//==================================

function updateDashboard(){

    const completed =
        tasks.filter(task=>task.completed);

    const pending =
        tasks.filter(task=>!task.completed);

    const high =
        tasks.filter(task=>task.priority==="High");

    const todayString =
        new Date().toISOString().split("T")[0];

    const todayTasks =
        tasks.filter(task=>task.dueDate===todayString);

    totalTasks.textContent =
        tasks.length;

    completedTasks.textContent =
        completed.length;

    pendingTasks.textContent =
        pending.length;

    highPriorityCount.textContent =
        high.length;

    todayCount.textContent =
        todayTasks.length;

    completedCount.textContent =
        completed.length;

    const progress =
        tasks.length===0
        ?0
        :Math.round((completed.length/tasks.length)*100);

    progressPercent.textContent =
        progress + "%";

    progressText.textContent =
        progress + "% Completed";

    progressFill.style.width =
        progress + "%";

}

//==================================
// Empty State
//==================================

function updateEmptyState(){

    emptyState.style.display =
        tasks.length===0
        ? "block"
        : "none";

}

//==================================
// Create Task Card
//==================================

function createTaskCard(task){

    const card =
        document.createElement("div");

    card.className =
        `task-card ${task.priority.toLowerCase()} ${task.completed?"completed":""}`;

    card.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed?"checked":""}
            >

            <div>

                <h3>${task.title}</h3>

                <p>

                    ${task.category}

                    •

                    ${task.priority}

                    •

                    Due:

                    ${task.dueDate || "No Date"}

                </p>

            </div>

        </div>

        <div class="task-actions">

            <button class="edit">

                <i class="fas fa-pen"></i>

            </button>

            <button class="delete">

                <i class="fas fa-trash"></i>

            </button>

        </div>

    `;

    //----------------------------------
    // Complete
    //----------------------------------

    card.querySelector("input")

    .addEventListener("change",()=>{

        task.completed =
            !task.completed;

        saveTasks();

        renderTasks();

    });

    //----------------------------------
    // Delete
    //----------------------------------

    card.querySelector(".delete")

    .addEventListener("click",()=>{

        tasks =
            tasks.filter(t=>t.id!==task.id);

        saveTasks();

        renderTasks();

    });

    //----------------------------------
    // Edit
    //----------------------------------

    card.querySelector(".edit")

    .addEventListener("click",()=>{

        const newTitle =
            prompt(

                "Edit Task",

                task.title

            );

        if(!newTitle) return;

        task.title =
            newTitle.trim();

        saveTasks();

        renderTasks();

    });

    return card;

}

//==================================
// Render Tasks
//==================================

function renderTasks(){

    taskList.innerHTML="";

    importantTaskList.innerHTML="";

    todayTaskList.innerHTML="";

    const today =
        new Date().toISOString().split("T")[0];

    tasks.forEach(task=>{

        const card =
            createTaskCard(task);

        taskList.appendChild(card);

        //----------------------------------
        // Important
        //----------------------------------

        if(task.priority==="High"){

            importantTaskList.appendChild(

                createTaskCard(task)

            );

        }

        //----------------------------------
        // Today
        //----------------------------------

        if(task.dueDate===today){

            todayTaskList.appendChild(

                createTaskCard(task)

            );

        }

    });

    updateDashboard();

    updateEmptyState();

}

//==================================
// Add Task
//==================================

addTask.addEventListener("click",()=>{

    const title =
        taskInput.value.trim();

    if(title===""){

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        id:Date.now(),

        title:title,

        category:category.value,

        priority:priority.value,

        dueDate:dueDate.value,

        completed:false,

        createdAt:new Date()

            .toISOString()

    });

    taskInput.value="";

    dueDate.value="";

    saveTasks();

    renderTasks();

});

//==================================
// Initial Load
//==================================

renderTasks();

//==================================
// Search
//==================================

searchTask.addEventListener("input", () => {

    const keyword = searchTask.value
        .toLowerCase()
        .trim();

    document.querySelectorAll(".task-card")
        .forEach(card => {

            const title = card.querySelector("h3")
                .textContent
                .toLowerCase();

            card.style.display =
                title.includes(keyword)
                ? "flex"
                : "none";

        });

});

//==================================
// Filters
//==================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.dataset.filter;

        document.querySelectorAll(".task-card")
            .forEach(card => {

                switch(filter){

                    case "all":

                        card.style.display = "flex";
                        break;

                    case "active":

                        card.style.display =
                            card.classList.contains("completed")
                            ? "none"
                            : "flex";

                        break;

                    case "completed":

                        card.style.display =
                            card.classList.contains("completed")
                            ? "flex"
                            : "none";

                        break;

                    case "high":

                        card.style.display =
                            card.classList.contains("high")
                            ? "flex"
                            : "none";

                        break;

                }

            });

    });

});

//==================================
// Export Tasks
//==================================

exportBtn.addEventListener("click", () => {

    const blob = new Blob(

        [JSON.stringify(tasks, null, 2)],

        {

            type:"application/json"

        }

    );

    const url =
        URL.createObjectURL(blob);

    const link =
        document.createElement("a");

    link.href = url;

    link.download = "taskflow-tasks.json";

    link.click();

    URL.revokeObjectURL(url);

});

//==================================
// Import Tasks
//==================================

importBtn.addEventListener("change", event => {

    const file = event.target.files[0];

    if(!file) return;

    const reader = new FileReader();

    reader.onload = e => {

        try{

            tasks =
                JSON.parse(e.target.result);

            saveTasks();

            renderTasks();

            alert("Tasks imported successfully.");

        }

        catch{

            alert("Invalid JSON file.");

        }

    };

    reader.readAsText(file);

});

//==================================
// Delete All Tasks
//==================================

deleteAllBtn.addEventListener("click", () => {

    const confirmDelete = confirm(

        "Delete ALL tasks?"

    );

    if(!confirmDelete) return;

    tasks = [];

    saveTasks();

    renderTasks();

});

//==================================
// Clear Completed
//==================================

clearCompleted.addEventListener("click", () => {

    tasks = tasks.filter(

        task => !task.completed

    );

    saveTasks();

    renderTasks();

});

//==================================
// Scroll To Top
//==================================

window.addEventListener("scroll", () => {

    scrollTop.style.display =

        window.scrollY > 300

        ? "block"

        : "none";

});

scrollTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

//==================================
// Loader
//==================================

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

        },500);

    },800);

});
