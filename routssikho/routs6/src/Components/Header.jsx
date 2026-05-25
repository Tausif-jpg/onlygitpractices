import React from 'react'
import {Link} from 'react-router-dom'
function Header() {
  return (
    <div>
      <Link to='/home' >home</Link>
      <Link to='/about' >about</Link>
      <Link to='/services' >services</Link>
      <Link to='/contact' >contact</Link>

    </div>
  )
}

export default Header
