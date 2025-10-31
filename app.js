const input = document.querySelector("#input");
const ol =document.querySelector("ol");
const alltodos = [];
function renderTodos(){ 
    ol.innerHTML = "";
for (let i=0; i<alltodos.length; i++){
        ol.innerHTML += `<li>${alltodos[i]}
        <button onclick="deleteTodo(${i})" >delete</button>
         <button onclick="editTodo(${i})" >edit</button>
        </li>`;
    }
    }
function addTodo(){
   ol.innerHTML = "";
    console.log(input.value);
    alltodos.push(input.value);
    console.log(alltodos);
    renderTodos()
input.value = "";}
    
 
function deleteTodo(index){
    alltodos.splice(index, 1);
    renderTodos();
}
function editTodo(index){
   const newTodo = prompt("edit your todo");
    alltodos.splice(index, 1, newTodo);
    renderTodos();
}

