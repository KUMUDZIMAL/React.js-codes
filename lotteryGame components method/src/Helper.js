
const genTicket=(arrSize)=>{
    let arr=new Array(arrSize)
for(let i=0;i<arrSize;i++){
    arr[i]=Math.floor(Math.random()*10)
}
return arr
}
const summation=(ticket)=>{
    // let sum=0
// ticket.map((num)=>{
// sum+=num
// } map is not a appropriate method for this task
// let sum1=0
 const sum=ticket.reduce((sum,num)=>sum+=num,0)
//  ticket.forEach((ele)=>{
//     sum1+=ele
//  }) forEach also works

return sum
// return sum1
}
export {genTicket,summation}