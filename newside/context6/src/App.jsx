import React from 'react'
import Parent from './component/Parent'
import { createContext } from 'react'
import { useContext } from 'react';
import { useState } from 'react';
export const gra=createContext();
function App() {
  const[them,settheam]=useState('red')
  return (
    <gra.Provider value={them}>
    <div style={{border:'2px solid green',height:'400px',width:'400px',margin:'auto'}}>
      <Parent />
      <button onClick={()=>{settheam(them=='red'?'blue':'red')}}>{them=='red'?'blue':'red'}</button>
      
    </div>
    </gra.Provider>
  )
}

export default App
