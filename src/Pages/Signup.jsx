import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./Signup.css"
const Signup = () => {
  const[firstname,setFirstName]=useState("");
  const [lastname,setLastName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const navigate=useNavigate();
  const handleSignup=()=>{
    if(firstname=="" || lastname=="" || email=="" || password=="")
    {
      alert("fill the from");
      return;
    }
    navigate('/profile')
    
  }
  return (
    <div className='divS1'>
        <div className='divS2'>
            <h1 className='signup'>SignUp</h1>
            <input
            type='text'
            placeholder='FirstName'
            className='firstname'
            onChange={(e)=>setFirstName(e.target.value)}
            />
              <input
            type='text'
            placeholder='LastName'
            className='lastname'
            onChange={(e)=>setLastName(e.target.value)}
            />
              <input
            type='text'
            placeholder='Email'
            className='emailS'
            onChange={(e)=>setEmail(e.target.value)}

            />
              <input
            type='password'
            placeholder='Password'
            className='passwordS'
            onChange={(e)=>setPassword(e.target.value)}
            />
            <button className='signupbtn'
            onClick={handleSignup}
            >SignUp</button>
            
            <p className='para'>Already account ? 
              <Link to='/' className='link'>Login</Link></p>

        </div>
    </div>
  )
}

export default Signup