import React from 'react'
import {Link} from 'react-router-dom'
import {Outlet} from 'react-router-dom'
function Home() {
  return (
    <div>
    <Link to='/home/child1'>child 1</Link>
    <Link to='/home/child2'>child 2</Link>
    <Outlet/>
    </div>
  )
}

export default Home
