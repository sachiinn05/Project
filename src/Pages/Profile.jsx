import React, { useState } from 'react'
import './Profile.css'
import { Link } from 'react-router-dom'

const Profile = () => {
   const [firstName,setFirstName]=useState("Sachin")
   const [lastName,setLastName]=useState("Singh");
   const [email, setEmail]=useState("singhsachin0517@gmail.com")


  return (
    <div>
        <div className='d11'>
            <h1 className='profile'>Profile</h1>
            <div className='d12'>
                <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPzTwkjB7HqvbMywAJhezkC_RaUxOurE0WMA&s'/>
            </div>
            <div className='d13'>
                <input
                type='text'
                className='p1'
                value={firstName}
                onChange={(e)=>setFirstName(e.target.value)}
                />
                <input type="text"
                className='p2'
                value={lastName}
                onChange={(e)=>setLastName(e.target.value)}
                />
                <input type='text'
                className='p3'
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />
                <Link to="/logout">Logout</Link>
            </div>
        </div>
    </div>
  )
}

export default Profile