import React from 'react'
import Grandchild from './Grandchild'

function Child() {
  return (
    <div  style={{height:'200px',width:'200px',border:'2px solid black',margin:'auto',padding:'50px'}}>
      <Grandchild />
    </div>
  )
}

export default Child
