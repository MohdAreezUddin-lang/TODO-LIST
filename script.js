let input = document.getElementById("todo-input");
let todoBtn = document.getElementById("add-btn");
let todoList = document.getElementById("todo-list");

todoBtn.addEventListener(`click` , () => {
    const inputText = input.value.trim();

    if(inputText === ""){
        alert("Please enter the task. ");
        return;
    }
    
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = inputText;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    
    deleteBtn.addEventListener(`click` , () => {
        li.remove();
    })

    li.appendChild(span);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
    
    input.value = "";

})