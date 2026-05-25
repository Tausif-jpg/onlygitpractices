import React, { useState } from 'react'
import Parent from './components/Parent'
import './App.css'
import { createContext } from 'react'
export const themes=createContext()

function App() {
const [them,setthem]=useState()
  return (
    <themes.Provider value={them}>
    <div style={{border:'2px solid black',width:'400px',height:'400px',margin:'auto'}}>
      <Parent />
      <button onClick={(e)=>{setthem(e.target.textContent)}}>{them==='blue'?'red':'blue'}</button>
    </div>
    </themes.Provider>
  )
}

export default App
