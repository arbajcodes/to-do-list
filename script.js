

const taskInput = document.getElementById("taskInput")
const addBtn = document.getElementById("addTask")
const taskList = document.getElementById("taskList")

function renderTask(){
  taskList.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks")) || []
  tasks.forEach((task,index) => {
    let li = document.createElement("li")
    li.textContent = task

    li.addEventListener("click",()=>{
      li.classList.toggle("done")
    })

    let delBtn = document.createElement("button")
    delBtn.textContent = "❌"
    delBtn.style.marginLeft = "10px"

    delBtn.addEventListener("click",()=>{
      deleteTask(index)
    })

    li.appendChild(delBtn)
    taskList.appendChild(li)
  });
}

function addTask(){
  let taskInputText = taskInput.value.trim();
  if(taskInputText === ""){
    alert("Please Enter a value!")
    return;
  }
  
  let tasks = JSON.parse(localStorage.getItem("tasks")) || []
  tasks.push(taskInputText)
  localStorage.setItem("tasks",JSON.stringify(tasks))
  taskInput.value = "";
  renderTask()
}


function deleteTask(index){
  let tasks = JSON.parse(localStorage.getItem("tasks")) || []
  tasks.splice(index,1)
  localStorage.setItem("tasks",JSON.stringify(tasks))
  renderTask()
}


addBtn.addEventListener("click",addTask)

window.addEventListener("load",renderTask)