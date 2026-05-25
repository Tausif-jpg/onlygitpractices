import React from 'react'
import { Link } from "react-router-dom";
function Header() {
  return (
    <div>
      <Link to='/about'>about</Link>
      <Link to='/home'>home</Link>
      <Link to='/contact'>contact</Link>
      <Link to='/Services'>services</Link>
    </div>
  )
}

export default Header
