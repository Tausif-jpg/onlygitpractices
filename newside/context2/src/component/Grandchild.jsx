import React from 'react'
import { useContext } from 'react'
import { mystore } from '../main'
import { setcol } from '../App'
 
function Grandchild() {
 const c=useContext(mystore)
 const them=useContext(setcol)
  return (
    <div style={{height:'100px',width:'100px',border:'2px solid black',margin:'auto',padding:'50px',backgroundColor:them==='red'?'blue':'red'}}>
      {c}
    </div>
  )
}

export default Grandchild
