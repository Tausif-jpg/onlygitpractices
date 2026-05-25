import React from 'react'
import {Link} from  "react-router-dom";

function Header() {
  return (
    <div>
      <nav>
        <h1>header</h1>
        <Link to="/">Home</Link>
        <Link to="/about">about</Link>
        <Link to="/contact">contact</Link>
        <Link to="/service">services</Link>
       
      </nav>
    </div>
  )
}

export default Header
