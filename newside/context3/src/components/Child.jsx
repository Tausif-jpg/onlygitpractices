import React from 'react'
import Grandchild from './Grandchild'

function Child() {
  return (
    <div style={{border:'2px solid black',width:'150px',height:'150px',margin:'auto'}}>
      <Grandchild />
    </div>
  )
}

export default Child
