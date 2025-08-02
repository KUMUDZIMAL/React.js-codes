import { v4 as uuidv4 } from 'uuid';
export default function AddButton({todos,setTodos,newTask,setNewTask}) {
    const addNewTask = (e) => {
        e.preventDefault(); // Prevent default form submission
        const trimmedTask = newTask.trim()
        if (trimmedTask) {
            setTodos((prevTodos) => {
                return [...prevTodos, { todo: newTask, id: uuidv4(), isDone: false }];
            });
            setNewTask(''); // Clear the input field after adding the task
        }
    }
    return (<button type='submit' onClick={addNewTask}>ADD</button>)
}
