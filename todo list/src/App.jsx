import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import './App.css';
import TodoTasks from './TodoTasks';
import Button from './Button';
import AddButton from './AddButton';

function App() {
  const [todos, setTodos] = useState([{ todo: "sample-task", id: uuidv4(),isDone:false }]);
  const [newTask, setNewTask] = useState('');

  const markAsDoneAll=(id)=>{
setTodos((prevTodos)=>{
return prevTodos.map((todo)=>{

return{...todo,isDone:true}
})  
})
}

  const clearAll=()=>{setTodos([])}

  const upadatAll=()=>{
  setTodos((prevTodos)=>{
  return prevTodos.map((todo)=>{
  return{...todo,todo:todo.todo.toUpperCase()}
  })  
  })}

 return (
    <div>
      <form>
        <label htmlFor="newtask">ADD NEW TASK</label>
        <br /><br />
        <input
          style={{ width: "300px", height: "50px" }}
          placeholder='Add new task'
          id="newtask"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          required />
       
        <br/> <br/>
 
        <br /><br />
  <AddButton todos={todos} setTodos={setTodos} newTask={newTask} setNewTask={setNewTask}/>
        <hr />
      <TodoTasks todos={todos} setTodos={setTodos}/>
      </form>
    <Button action={upadatAll} name={"Uppercase All"}/>
      <div>
      <Button action={markAsDoneAll} name={"Mark As Done All"}/>
    </div>
    <div>
    <Button action={clearAll} name={"Clear All"}/>
    </div>
</div>
    )
  }

export default App;
