import { useState } from 'react'
import './App.css'
import '@fortawesome/fontawesome-free/css/all.min.css';


function App() {
  const [count, setCount] = useState(0)
  const [isLiked,setisLiked]=useState(false)
  let styles={color:"red",fontSize:"30px"}
  let styles2={fontSize:"30px"}
let toggleButton=()=>{
  setisLiked(!isLiked)
  {isLiked?<i className="fa-solid fa-heart"></i>:<i className="fa-regular fa-heart"></i>}
}
let incCount=()=>{
  setCount(count+1)
  console.log(count)
}
  return (
    <>
    <h1>Count is {count}</h1>
    <button onClick={incCount}>INCREASE COUNT</button>
   <p onClick={toggleButton}>{isLiked?<i className="fa-solid fa-heart" style={styles}></i>:<i className="fa-regular fa-heart" style={styles2}></i>}
  </p>
    </>
  ) 
}

export default App
