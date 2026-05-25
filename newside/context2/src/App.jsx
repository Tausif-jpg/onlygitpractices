import React, { createContext, useState} from 'react'
import Parent from './component/Parent'
import './App.css'
export const setcol=createContext()

function App() {

  const [them,setthem]=useState('blue')
  return (
    <setcol.Provider value={them}>
      <div style={{height:'400px',width:'400px',border:'2px solid black',margin:'auto'}}>
      <Parent />
      <button onClick={(e)=>setthem(e.target.textContent)}>{them==='blue'?'red':'blue'}</button>
      </div>
    </setcol.Provider>
  )
}

export default App
