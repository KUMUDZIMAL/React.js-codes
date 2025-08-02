// import { genTicket } from "./Helper";
// export default function Button({ticket,ticketSize,setTicket}){
//     const buyTicket=()=>{
//             setTicket(genTicket(ticketSize))
//     }
//     return(<>

//     <button onClick={buyTicket}>Buy Ticket</button>
    
//     </>)
// }
export default function Button({action}){
    return(<button onClick={action}>Buy Ticket</button>)
}