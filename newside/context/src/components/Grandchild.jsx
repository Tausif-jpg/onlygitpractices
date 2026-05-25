import React, { useContext } from 'react'
import {myContext} from '../main'
import { sendcolor } from '../App'
function Grandchild() {
    const c=useContext(myContext)
    const tsendcolor=useContext(sendcolor)
  return (
    <div style={{height:'100px',width:'100px',border:'2px solid black',padding:'50px',backgroundColor:tsendcolor=='light'?'cyan':'blue'}}>
      {c}
    </div>
  )
}

export default Grandchild
