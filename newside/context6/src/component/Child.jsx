import React from 'react'
import Grandchild from './Grandchild'

function Child() {
  return (
    <div style={{border:'2px solid green',height:'200px',width:'200px',margin:'auto',padding:'50px'}}>
      <Grandchild />
      
    </div>
  )
}

export default Child
