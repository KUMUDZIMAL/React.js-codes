const genTicket=(arrsize)=>{
    let arr=new Array(arrsize)
for(let i=0;i<arrsize;i++){
   arr[i]=Math.floor(Math.random()*10)
}
return arr
}
const summation=(ticket)=>{
   
    const sum=ticket.reduce((sum,num)=>sum+=num,0)
    return sum
    }
export {genTicket,summation}