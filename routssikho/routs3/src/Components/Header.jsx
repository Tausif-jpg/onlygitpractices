import React from 'react'
import {Link} from 'react-router-dom'
function Header() {
  return (
    <div >
      <div>
      <h2>My site</h2>
    </div>
    <div>
      <Link to='/home'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact' >Contact</Link>
      <Link to='/services'>Services</Link>
      
    </div>
    </div>
  )
}

export default Header
