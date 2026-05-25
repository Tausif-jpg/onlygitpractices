import React from 'react'
import { useContext } from 'react'
import { vrt } from '../main'
import { gra } from '../App'

function Grandchild() {
    const c=useContext(vrt)
    const b=useContext(gra)
  return (
     <div style={{border:'2px solid green',height:'100px',width:'100px',margin:'auto',padding:'50px',backgroundColor:b}}>
      
{c}
      
    </div>
  )
}

export default Grandchild
