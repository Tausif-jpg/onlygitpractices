import React from 'react'
import {  increament,decreament,reset } from './redux/actions'
import {useDispatch, useSelector } from 'react-redux'
function App() {
  const dispatch=useDispatch()
  const count = useSelector((state)=>state.count)
  
  return (
    <div>
      <p>{count}</p>
      <button onClick={()=>dispatch(increament())}>+</button>
      <button onClick={()=>dispatch(decreament())}>-</button>
      <button onClick={()=>dispatch(reset())}>reset</button>
    </div>
  )
}

export default App
