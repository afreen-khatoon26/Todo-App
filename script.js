const taskInput =
document.getElementById("taskInput");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);
}

function renderTasks(filter="all"){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

if(
filter==="active" &&
task.completed
)return;

if(
filter==="completed" &&
!task.completed
)return;

const li =
document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML=`

<span onclick="toggleTask(${index})">
${task.text}
</span>

<div>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>
`;

taskList.appendChild(li);

});
}

addBtn.addEventListener("click",()=>{

const text =
taskInput.value.trim();

if(text==="") return;

tasks.push({
text:text,
completed:false
});

saveTasks();
renderTasks();

taskInput.value="";

});

function toggleTask(index){

tasks[index].completed =
!tasks[index].completed;

saveTasks();
renderTasks();

}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
renderTasks();

}

function filterTasks(type){

renderTasks(type);

}

renderTasks();