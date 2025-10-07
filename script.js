
        function addTask(){
            task = taskInput.value
            console.log(task); 
    if(task==""){
       alert("please fill the form") 
    }
else{
    //addtodolist
let li = document.createElement('li')
li.innerHTML = `<div class="flex align-center mt-6 items-center text-light"><img src="https://www.citypng.com/public/uploads/preview/hd-green-tick-mark-sticker-effect-png-701751695051693yipc7hvi6t.png?v=2025061913" width="30px" class="me-2"> ${task} <button class="btn ms-5" type="button" onclick="editTask(this)"><img src="https://png.pngtree.com/png-vector/20191001/ourmid/pngtree-file-edit-icon-isolated-on-abstract-background-png-image_1765366.jpg" width="30px" height="30px"></button><button onclick="deleteTask(this)" class="btn"><img src="https://img.freepik.com/premium-vector/cross-deletion-symbol-vector-illustration-gray-background-eps-10_1135708-2224.jpg" width="30px" height="30px"></button></div>`
taskList.appendChild(li)
taskInput.value=" "
}
}
function editTask(button){
    console.log(button);
    li=button.parentNode
    console.log(li);
    console.log(li.childNodes[1]);
    currentText=li.childNodes[1].textContent
    console.log(currentText);
    newText= prompt("Enter Task",currentText)
    if(newText){
        li.childNodes[1].textContent=newText
    }
}
function deleteTask(button){
    console.log(button);
    console.log(button.closest("li"));
    let li = button.closest("li")
    li.remove()
}

