import React from 'react'
import { useContext } from 'react'
import { setc } from '../main'
import { themes } from '../App'

function Grandchild() {
const b=useContext(setc)
const c=useContext(themes)
    return (
    <div style={{border:'2px solid black',width:'50px',height:'50px',margin:'auto',padding:'30px',background:c}}>
      {b}
    </div>
  )
}

export default Grandchild
