import React from 'react'
import {Link} from 'react-router-dom'
function Header() {
  return (
    <div>
      <Link to='/home'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/services'>services</Link>
        <Link to='/contact'>Contact</Link>
    </div>
  )
}

export default Header
