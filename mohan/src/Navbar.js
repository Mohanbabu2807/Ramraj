import React from 'react'
import './Navbar.css'
import logo from './image/logo.png'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div>
      <nav className='navbar'>
        <img src={logo} />
        <label>SEARCH:<input type='text'></input></label>
        <ul>
          <Link to="/homepage"><li>Home</li></Link>
         <Link to="/mens"><li>Men</li></Link>
         <Link to="/dhotis"> <li>Dhotis</li></Link>
          <Link to="/Singlecrud"><li>Singlecrud</li></Link>
          <Link to="/Edit"><li>Edit</li></Link>
          <Link to="/Update"><li>UPDATE</li></Link>
          <Link to="/Upload"><li>Upload</li></Link>
         <Link to="/cart"><li>Cart</li></Link> 
         <Link to="/register"><li>Register</li></Link> 
         <Link to="/login"><li>Login</li></Link> 
          </ul>
        
            </nav>
          
    </div>
  )
}

export default Navbar