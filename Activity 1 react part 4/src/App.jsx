import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import './App.css'

function App() {

  let styles={backgroundColor:"yellow",color:"black"}
  // const[moves,setmoves]=useState({blue:0,red:0,yellow:0,green:0})
  // let updateBlue=()=>{
  //   console.log("blue moves")
  //   setmoves((prevMoves)=>{
  //   return {...prevMoves,blue:moves.blue+1}
  // })}
  // let updateRed=()=>{
  //   console.log("red moves")
  //   setmoves((prevMoves)=>{
  //   return {...prevMoves,red:moves.red+1}
  // })}
  // let updateYellow=()=>{
  //   console.log("yellow moves")
  //   setmoves((prevMoves)=>{
  //   return {...prevMoves,yellow:moves.yellow+1}
  // })}
  // let updateGreen=()=>{
  //   console.log("green moves")
  //   setmoves((prevMoves)=>{
  //   return {...prevMoves,green:moves.green+1}
  // })}
    const[arr,setarr]=useState([{move:"no moves",id:uuidv4()}])
 let updateBlue=()=>{
      setarr((prevArr)=>{
        return [...prevArr,{move: "blue moves", id: uuidv4()}]
      })
     console.log(arr) 
    }          
    let updateRed=()=>{
      setarr((prevArr)=>{
        return [...prevArr,{move: "red moves", id: uuidv4()}]
      })
     console.log(arr) 
    }
    let updateYellow=()=>{
      setarr((prevArr)=>{
        return [...prevArr,{move: "yellow moves", id: uuidv4()}]
      })
     console.log(arr) 
    }
    let updateGreen=()=>{
      setarr((prevArr)=>{
        return [...prevArr,{move: "green moves", id: uuidv4()}]
    
      })
     console.log(arr) 

    }
  return(
<>
<ul>{arr.map((moves,index)=>(


  // <li key={index}>{moves.move}</li> this is also right

  <li key={moves.id}>{moves.move}</li>

))}</ul>
<h2>Blue is </h2>
<button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
<h2>Red is </h2>
<button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>
<h2>Yellow is </h2>
<button style={styles} onClick={updateYellow}>+1</button>
<h2>Green is </h2>
<button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
</>
  )
  
}

export default App
