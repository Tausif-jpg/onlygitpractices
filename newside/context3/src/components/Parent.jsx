import React from 'react'
import Child from './Child'

function Parent() {
  return (
    <div style={{border:'2px solid black',width:'200px',height:'200px',margin:'auto',padding:'50px'}}>
      <Child />
    </div>
  )
}

export default Parent
