import React from 'react'
import { useContext } from 'react'
import { setr } from '../main'
import { sett } from '../App'

function Grandchild() {
    const c=useContext(setr)
    const b=useContext(sett)
  return (
    <div style={{border:'2px solid yellow',height:'200px',width:'200px',margin:'auto',padding:'50px',background:b==='blue'?'blue':'green'}}>
      {c}
    </div>
  )
}

export default Grandchild
