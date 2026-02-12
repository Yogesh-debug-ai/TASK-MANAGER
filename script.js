/* 🌗 LOAD SAVED THEME FIRST */
const savedTheme = localStorage.getItem("theme");
if(savedTheme === "dark"){
    document.body.classList.add("dark");
}

/* 🔊 SOUND */
const sound = document.getElementById("reminderSound");

/* 📦 TASK STORAGE */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* 💾 SAVE TASKS */
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* 📊 UPDATE PROGRESS BAR (based on subtasks) */
function updateProgress(){

    let totalSubs = 0;
    let doneSubs = 0;

    tasks.forEach(task=>{
        task.subtasks.forEach(sub=>{
            totalSubs++;
            if(sub.done) doneSubs++;
        });
    });

    const percent = totalSubs ? (doneSubs/totalSubs)*100 : 0;

    document.getElementById("progressBar").style.width = percent + "%";
}

/* 🎨 RENDER TASKS */
function renderTasks(){

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");

        li.innerHTML = `
        <div>

            <strong>${task.text}</strong><br>
            <small>${task.time ? new Date(task.time).toLocaleString() : ""}</small>

            <ul class="subtasks">
            ${task.subtasks.map((sub,subIndex)=>`
                <li>
                    <input type="checkbox"
                    ${sub.done ? "checked":""}
                    onchange="toggleSubtask(${index},${subIndex})">

                    <span class="${sub.done ? "done":""}">
                        ${sub.text}
                    </span>
                </li>
            `).join("")}
            </ul>

            <button class="anime-btn" onclick="addSubtask(${index})">+ Add To-Do</button>

        </div>

        <div>
            <button class="anime-btn" onclick="editTask(${index})">✏</button>
            <button class="anime-btn" onclick="deleteTask(${index})">❌</button>
        </div>
        `;

        list.appendChild(li);
    });

    updateProgress();
}

/* ➕ ADD MAIN TASK */
function addTask(){

    const input = document.getElementById("taskInput");
    const time = document.getElementById("taskTime");

    if(input.value.trim() === "") return;

    tasks.push({
        text: input.value,
        time: time.value,
        subtasks: [],
        reminded:false
    });

    input.value = "";
    time.value = "";

    saveTasks();
    renderTasks();
}

/* ➕ ADD SUBTASK */
function addSubtask(taskIndex){

    const text = prompt("Enter To-Do Task");

    if(!text) return;

    tasks[taskIndex].subtasks.push({
        text:text,
        done:false
    });

    saveTasks();
    renderTasks();
}

/* ☑ TOGGLE SUBTASK CHECKBOX */
function toggleSubtask(taskIndex, subIndex){

    const sub = tasks[taskIndex].subtasks[subIndex];
    sub.done = !sub.done;

    saveTasks();
    renderTasks();
}

/* ✏ EDIT MAIN TASK */
function editTask(index){

    const newText = prompt("Edit Task:", tasks[index].text);

    if(newText){
        tasks[index].text = newText;
        saveTasks();
        renderTasks();
    }
}

/* ❌ DELETE TASK */
function deleteTask(index){
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

/* 🌙 DARK / LIGHT MODE TOGGLE */
function toggleDarkMode(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }
}

/* 🔔 REMINDER SYSTEM WITH SOUND */
setInterval(()=>{

    const now = new Date().getTime();

    tasks.forEach(task=>{

        if(!task.reminded && task.time){

            const taskTime = new Date(task.time).getTime();

            if(now >= taskTime){
                if(sound){
                    sound.play().catch(()=>{});
                }
                alert("Reminder: " + task.text);
                task.reminded = true;
            }
        }
    });

    saveTasks();

},30000);

/* 🚀 INITIAL RENDER */
renderTasks();
