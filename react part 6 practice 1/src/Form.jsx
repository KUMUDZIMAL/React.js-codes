import { useState } from "react";

function Form(){
    // const [fullName,setfullName]=useState("")
    const [details,setdetails]=useState({userName:"",password:"",phoneNo:""})
     const handleSubmit=(event)=>{
        event.preventDefault();
        setdetails({
            userName:"",
            password:"",
            phoneNo:""
        })
     
     }
     const handleChange=(e)=>{
        setdetails((currVal)=>{
            return {
           ...currVal ,
        [e.target.name]:e.target.value
        }})
          
     }
    return(
        <div>
            <form onSubmit={handleSubmit}>
            <label htmlFor="username">ENTER YOUR USERNAME</label>
            &nbsp; &nbsp; &nbsp;
                <input type="text" id="username" name="userName" value={details.userName} onChange={handleChange} required/>
                <br></br>
                <br></br>
                
                <label htmlFor="password">ENTER YOUR PASSWORD</label>
             
                &nbsp; &nbsp; &nbsp;
                <input type="password" id="password" name="password" value={details.password} onChange={handleChange} required/>
                <br></br>
                <br></br>
                
                <label htmlFor="phone">ENTER YOUR PHONE NO</label>
             &nbsp; &nbsp; &nbsp;
             <input type="tel" id="phone" name="phoneNo" value={details.phoneNo} onChange={handleChange} 
                       pattern="[0-9]{10}" title="Enter a valid 10-digit phone number" />
                <br></br>
                

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}


export default Form;