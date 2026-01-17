import React, { useState } from 'react'
import { Link,  useNavigate } from 'react-router-dom'
import "./Login.css";
const Login = () => {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const navigate=useNavigate();
  
  const handleLogin=()=>{
    if(email=="" || password=="")
    {
      setError("Fill all fields");
    return ;
    }
    setError("");
    navigate('/profile')
  }

  return (
    <div className='div1'>
        <div className='div2'>
            <h1 className='login'>Login</h1>
            <input
            type='text'
            placeholder='Email'
            onChange={(e)=>setEmail(e.target.value)}
            className='email'
            />
             <input
            type='password'
            placeholder='Password'
            onChange={(e)=>setPassword(e.target.value)}
            className='password'
            />
            <button className='loginbtn'
            onClick={handleLogin}
            >Login</button>
            {error && <p className='error'>{error}</p>}

            <p className='para'>Don't have account ? 
                <Link to='/signup' 
                className='link'
                >Signup</Link>
                </p>
                <p>
                  <Link to='/forgetpassword'
                  className='forgetpassowrd'
                  >Forget Password</Link>
                </p>
        </div>
    </div>
  )
}

export default Login