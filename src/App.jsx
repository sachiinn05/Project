
import React from "react"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Login from "./Pages/Login"
import Signup from "./Pages/Signup"
import ForgetPassword from "./Pages/ForgetPassword"
import Profile from "./Pages/Profile"
import Logout from "./Pages/Logout"

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/forgetpassword" element={<ForgetPassword/>}/>
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/logout" element={<Logout/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App