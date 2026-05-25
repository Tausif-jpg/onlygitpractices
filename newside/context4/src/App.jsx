import React from 'react'
import './App.css'
import { createContext } from 'react'
import Parent from './component/Parent'
import { useState } from 'react'
export const sett=createContext()

function App() {
  const [them,settheam]=useState('blue')
  return (
    <sett.Provider value={them}>
      
      <Parent />
      <button onClick={(e)=>{settheam(e.target.textContent)}}>{them==='blue'?'green':'blue'}</button>
   
    </sett.Provider>
  )
}

export default App
