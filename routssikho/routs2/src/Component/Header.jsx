import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header  className=' bg-gray-400 text-white text-2xl flex flex-col lg:flex-row justify-center lg:justify-between items-center px-10 py-4'>
      <h1>my <span className='bg-cyan-400  text-black'> site</span></h1>
      <nav className='flex flex-col text-xl lg:text-2xl lg:flex-row gap-2 lg:gap-4'>{/*// flex flex-col text-xl lg:text-2xl lg:flex-row gap-2 lg:gap-4*/}
      <Link to='/about'>About</Link>
      <Link to='/contact'>contact</Link>
      <Link to='/home'>Home</Link>
      <Link to='/services'>services</Link>
      </nav>
    </header>
  )
}

export default Header
