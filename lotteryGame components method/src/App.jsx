
import Lottery from './Lottery'
import './App.css'
import { summation } from './Helper'

function App() {
  // const winCondition=(ticket)=>{
  //   return summation(ticket)===15
  // }
  const winCondition=(ticket)=>{
    return ticket.every((num)=>
      num===ticket[0]
    )
  //   // return ticket.forEach((num)=>{num===ticket[0]})  this is wrong 
  }
  return (
    <>
     <Lottery ticketSize={3} winCondition={winCondition}/>
    </>
  )
}

export default App
