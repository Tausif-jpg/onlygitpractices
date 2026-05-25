import React, { useState } from 'react'
import Parent from './components/Parent'
import  './App.css'
import { createContext } from 'react'
export const sendcolor=createContext();
function App() {
  const[them,setthem]=useState('dark')
  return (
    <sendcolor.Provider value={them}>
    <div style={{height:'400px',width:'400px',border:'2px solid black',padding:'50px',margin:'auto',backgroundColor:them=='light'?'yellow':'purple'}}>
     <Parent />

     <button  onClick={(e)=>setthem(e.target.textContent)}>{them==='dark'?'light':'dark'}</button>
    </div>
    </sendcolor.Provider>
  )
}

export default App
