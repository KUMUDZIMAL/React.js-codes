import { useState } from "react";
import Ticket from "./Ticket";

import { genTicket,summation} from "./Helper";
import Button from "./Button";
export default function Lottery({ticketSize,winCondition}){
const[ticket,setTicket]=useState(genTicket(ticketSize))
const isWinning=winCondition(ticket)
const buyTicket=()=>{
    setTicket(genTicket(ticketSize))
}
return(<>
<div>
    <Ticket ticket={ticket}/>
</div>

{/* <button onClick={buyTicket}>Buy Ticket</button> */}
{/* <Button ticket={ticket} ticketSize={ticketSize} setTicket={setTicket}/> */}
<Button action={buyTicket}></Button>
{isWinning&&<h2>Congratulations! You won</h2>}

</>)

}
