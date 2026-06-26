




const input = document.getElementById("add-task");
const taskItems = document.querySelector("#task-items");

const todoList = document.querySelector("#todo");

const todoCount =document.getElementById("todo-count"); 
const allCount =document.getElementById("all-count"); 
const doneCount =document.getElementById("done-count"); 

let tasks=[];

 
const filterBtns= document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn=>{

    btn.addEventListener("click", function(){
        const type = this.dataset.type;

        if(type==="all"){
             renderTasks(tasks);
        }

        else if(type==="done") {
             renderTasks(tasks.filter(function(task){
                return(task.completed);
             }));
        }
        else if(type==="todo"){
            renderTasks(tasks.filter(function (task){
                return(! task.completed);
            }));
        }
    })
});




// enter event

input.addEventListener("keydown",function(event){
    if (event.key==="Enter"){

        addTask();

    }
});


function updateCount(){

    const todoCountLength= tasks.filter(function(task){
        return(!task.completed);
    }).length;

    todoCount.textContent = todoCountLength;

    const allCountLength= tasks.length;

    allCount.textContent = allCountLength;


    
    const doneCountLength= tasks.filter(function(task){
        return(task.completed);
    }).length;

    doneCount.textContent = doneCountLength;


}




 function addTask(){

   
    const taskText = input.value;
  

    if(taskText!==""){


        const task = {
             
            text: taskText,
            id: Date.now(),

            completed: false
        }
        tasks.push(task);

        
        
        renderTasks(tasks);

                // TODO:
            // taskItem.addEventListener("click", function(){
            
            //     check.checked =! check.checked;
                

            //     isCompleted();

            // });

            //filterBtn
           
    }


     


 }
 updateCount();
 
 function renderTasks(list){

    taskItems.innerHTML = "";

    list.forEach(task => {
    
    const taskItem = document.createElement("li");
    taskItem.className= "task";
    taskItem.classList.add("responsive-text");


    const left = document.createElement("div");
    

    // input checkbox
    const check = document.createElement("input");
    check.type="checkbox";
    
    check.checked = task.completed;


    const taskTextItem = document.createElement("span");
    taskTextItem.textContent = task.text;
    
    left.appendChild(check);
    left.appendChild(taskTextItem);

    left.classList.add("left"); 
    
    taskItem.appendChild(left);

    
    function isCompleted(){
        task.completed = check.checked;
        
        if(task.completed){
            

            taskItem.classList.add("text-decoration-line-through");
           

           

        }
        else {
            taskItem.classList.remove("text-decoration-line-through");
           
        }

    }


    check.addEventListener("change", isCompleted);

    updateCount();

  
    //deletedbtn
    const deleteBtn = document.createElement("button");
    deleteBtn.addEventListener("click", function(){

        taskItem.remove();

        tasks= tasks.filter ( function(item){
            return(item.id !== task.id);
        }
      ) });

      updateCount();

    //style deletedbtn
    deleteBtn.style.border="none";
    deleteBtn.style.textAlign="center";
    deleteBtn.style.width= "18px";
    deleteBtn.style.height= "18px";
    deleteBtn.style.background ="transparent";
    deleteBtn.classList.add("hidden-btn");

    //deletedBtn icon
    const icon = document.createElement("i");
    icon.classList.add("fa-solid", "fa-x");
    icon.style.width="11.758511543273926px";
    icon.style.height="11.758511543273926px";
 
    deleteBtn.appendChild(icon);
    taskItem.appendChild(deleteBtn);

    taskItems.appendChild(taskItem);
    
    


    });
    
   
    input.value="";
}


