export default function TodoTasks({ todos,setTodos}) {
    const deleteNewTask = (id) => {

        let copy = todos.filter((todo) =>
            // todo.id!=id this also works bcoz id comes from same place i.e uuidv4() so it is expected to be of same data type
            todo.id !== id
        )
        setTodos(copy)
    }; 
     
  const markAsDone=(id)=>{
    setTodos((prevTodos)=>{
      return prevTodos.map((todo)=>{
        if(todo.id===id){  
        
          return{...todo,isDone:true}
      }
      else{
        return todo
      }
      
      })  
      })
  }
  const updateOne=(id)=>{
    setTodos((prevTodos)=>{
    return prevTodos.map((todo)=>{
      if(todo.id===id){
      return{...todo,todo:todo.todo.toUpperCase()}
      }
      else {
        return todo; // Return the todo without modification if ID doesn't match
      }
    })  
    })}
    
    return (<><h3>TODO TASKS</h3>
        <ul>
            {todos.map((task) => (
                <li key={task.id}>

                    <span style={{ textDecoration: task.isDone ? 'line-through' : 'none' }}>{task.todo}</span>
                    <button onClick={() => { deleteNewTask(task.id) }}>DELETE</button>
                    <button onClick={() => { updateOne(task.id) }}>UPPERCASE </button>

                    <button onClick={() => { markAsDone(task.id) }}>MARK AS DONE </button>
                </li>
            ))}

        </ul></>)
}