import React, { useContext } from 'react'
import Child from './Child'
import { sendcolor } from '../App'


function Parent() {
    const seter=useContext(sendcolor)
  return (
    <div style={{height:'300px',width:'300px',border:'2px solid black',padding:'50px',backgroundColor:seter=='dark'?'green':'red'}}>
      <Child />
    </div>
  )
}

export default Parent
