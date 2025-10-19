import './App.css';
import {useState} from 'react';

export default function App() {

  let [todoList,setTodoList]=useState([])
  
let saveTodoList=(event)=>{
  let toname = event.target.toname.value.trim();
  if(!todoList.includes(toname)){
    let finalTodoList=[...todoList,toname]
    setTodoList(finalTodoList)
  }

    
  
  else{
    alert("Task already exists")
  } 
  event.preventDefault();
}

let list = todoList.map((value,index)=>{
  return(
<TodoListItem value={value} key={index} indexNumber={index}
todoList={todoList}
 setTodoList={setTodoList}
/>
  )
})


return (
  <div>
      <h1>ToDo App </h1>

      <form onSubmit={saveTodoList}>
    <input type="text" name='toname'   placeholder="Enter task" />
    <button type="submit">Add Task</button>
      </form>

      <div className='outerDiv'>
  <ul>
{list}
    </ul>  
</div>

  </div>
)
}

function TodoListItem({value ,indexNumber,todoList,setTodoList}) {
    let [status,setStatus]=useState(false)

    let deleteRow = ()=>{
   let finalData = todoList.filter((value,index)=>index!==indexNumber)
    setTodoList(finalData)
   }
      
   let checkStatus =()=>{
    setStatus(!status)
   }

return(

<li className={(status) ? 'completetodo' : ""} onClick={checkStatus}>  {indexNumber+1} {value}  <span onClick={deleteRow}>&times;</span></li>

)
}