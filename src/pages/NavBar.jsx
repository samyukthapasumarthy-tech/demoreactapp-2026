import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import About from './About'
import Contact from './Contact'
import Login from './Login'
import Home from './Home'
import Registration from './Registration'
import './style.css'
import Demo4 from '../apidemo/Demo4'
import Demo3 from '../apidemo/Demo3'
import Demo2 from '../apidemo/Demo2'
import DemoLocal from '../storagedemo/DemoLocal'
export default function NavBar() {
  return (
    <div>    
       {/* / is not mandotory */}
      <nav>
       <Link to="/">Home</Link>
        
       <Link to="/about">About</Link> 
       <Link to="/contact">Contact</Link>
       <Link to="/login">Login</Link>
       <Link to="/reg">Register</Link> 
       
       
       

       </nav>





          {/* router - routes - route */}
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/reg"  element={<Registration/>} />
   <Route path="/demo2" element={<Demo2/>}/>
         
          <Route path="/demo3" element={<Demo3/>}/>
            <Route path="/demo4" element={<Demo4/>}/>
            <Route path="/demolocal" element={<DemoLocal/>} />
        </Routes>
        
    </div>
  )
}

// link  tag will be changed to achor tag 