import { useState,useEffect } from "react";
function Counter(){
    const[countx,setCountx]=useState(0)
    const[county,setCounty]=useState(0)
    const[countz,setCountz]=useState(0)

    const incCountx=()=>{
        setCountx((currValue) => {return currValue + 1}); 
    }
        
    const incCounty=()=>{
        setCounty((currValue) => {return currValue + 1}); 
    }
    const incCountz=()=>{
        setCountz((currValue) => {return currValue + 1}); 
    }
    
    useEffect(()=>{
        console.log(countx)
        console.log(county)
    },[countx,county])
    return(
        <>
        <h3>Countx is {countx}</h3>
        <button onClick={incCountx}>increase count by 1</button>
        <h3>County is {county}</h3>
        <button onClick={incCounty}>increase count by 1</button>
        <h3>Countz is {countz}</h3>
        <button onClick={incCountz}>increase count by 1</button>
        </>
    )

}
export default Counter;