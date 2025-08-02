
import { useState } from "react"
import { genTicket,summation } from "./genTicket"
    
export default function Lottery(){
const [ticket ,setTicket]=useState(genTicket(3))

const winningCondition=summation(ticket)===15
const buyTicket=()=>{
    setTicket(genTicket(3))
}

return(
<div>
    <h3>Lottery Game</h3>
    <div>
    {ticket.map((num, index) => (
          <span key={index}>{num}</span>
        ))}
    </div>
{winningCondition && <h2>Congratulations! You won</h2>}
    <button onClick={buyTicket}>Buy Ticket</button>
</div>


)
}
