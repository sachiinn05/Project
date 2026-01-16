import React, { useState } from 'react'
import "./ForgetPassword.css"
const ForgetPassword = () => {
    const [error,setError]=useState("");
    const [email,setEmail]=useState("");
    const handleSubmit=()=>{
        if(email==="")
        {
            setError("Email is requried ");
            return;
        }
        setError("");
        console.log("Reset link send to:",email);
        
    }
  return (
    <div className='d1'> 
        <div className='d2'>
            <h1 className='h1'>Forget Password</h1>
            <input
            type='text'
            placeholder='Email'
            className='emailP'
            onChange={(e)=>setEmail(e.target.value)}
            />
            <button className='buttonP'
             onClick={handleSubmit}
            >
                Forget Password
            </button>
            {error && <p className='error1'>{error}</p>}
        </div>
    </div>
  )
}

export default ForgetPassword