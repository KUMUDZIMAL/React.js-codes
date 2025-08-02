import TicketNum from "./TicketNum"

export default function Ticket({ticket}){
return(
    <>
    {ticket.map((number,index)=>(
      <TicketNum key={index} num={number}/>
    ))}
    </>
)
}