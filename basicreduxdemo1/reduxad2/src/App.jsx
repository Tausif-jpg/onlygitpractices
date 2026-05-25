import React from 'react'
import {useDispatch,useSelector} from 'react-redux'
import { decreament, increament,uservalue,reset } from './redux/reducer'
function App() {
  const dispatch=useDispatch()
  const counter=useSelector((state)=>state.counter.value)
  return (
    
    <div>
      <p>{counter}</p>
      <button onClick={()=>dispatch(increament())}>+</button>
      <button onClick={()=>dispatch(decreament())}>-</button>
      <button onClick={()=>dispatch(uservalue(5))}>button</button>
      <button onClick={()=>dispatch(reset())}>0</button>
    </div>
  )
}

export default App
