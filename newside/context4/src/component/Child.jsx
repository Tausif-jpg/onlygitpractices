import React from 'react'
import Grandchild from './Grandchild'

function Child() {
  return (
    <div style={{border:'2px solid blue',height:'300px',width:'300px',margin:'auto',padding:'50px'}}>
      <Grandchild />
    </div>
  )
}

export default Child
