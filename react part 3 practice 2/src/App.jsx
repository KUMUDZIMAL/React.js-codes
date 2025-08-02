import { useState } from 'react'
import './App.css'
function init(){
  console.log("init was executed") 
  return 10*Math.random()
}
function App() {
    const [count, setcount] = useState(init)
  // const [count, setcount] = useState(init())
  
  // let value=init()
  // console.log(value)
  // console.log("Component is rendered")
  // console.log(`count is ${count}`)
  let incCount=()=>{
    setcount((count)=>{
      return count+1
    })
    setcount((count)=>{
     return count+1
    })
    setcount((count)=>{
      return count+1
    })
    setcount((count)=>{
      return count+1
    })
    setcount((count)=>{
      return count+1
    })
    
    // console.log(`Inside incCount count is ${count}`)
  }

  return (

    <>
    <h1>COUNT IS {count}</h1>
    <button onClick={incCount}>INCREASE COUNT</button>
    </>
  )
}

export default App
