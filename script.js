function addTask(){
    const taskInput = document.getElementById("taskinput");
    const taskText = taskInput.value.trim();


    if (taskText === ""){
        alert("Por favor, digite uma tarefa...")
        return;
    }

    const li = document.createElement("li")
    li.content = taskText;

    li.addEventListener("click" , function(){
    li.classList.toggle("complete")
    });
    const removebutton = document.createElement('button')
    removebutton.textContent = "remover";
    removebutton.addEventListener("click", function (e){
        e.stopPropagation();
        li.remove();
    });
    li.appendChild(removebutton);
    const tasklist = document.getElementById('tasklist');
    tasklist.appendChild(li);
    taskInput.value;
}