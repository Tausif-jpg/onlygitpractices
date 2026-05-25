import React from 'react'
import Child from './Child'

function Parent() {
  return (
    <div style={{border:'2px solid blue',height:'400px',width:'400px',margin:'auto',padding:'50px'}}>
      <Child />
    </div>
  )
}

export default Parent
