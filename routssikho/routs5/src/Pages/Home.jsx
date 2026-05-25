import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Home() {
  return (
    <div>
      <Link to={'/home/child1'}>child1</Link>
       <Link to={'/home/child2'}>child2</Link>
      <Outlet />
    </div>
  )
}

export default Home
