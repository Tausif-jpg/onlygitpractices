import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { increment,decrement } from './redux/reducer'

function App(){

  const dispatch = useDispatch()

  const count = useSelector((state)=>{
    console.log(state)
    return state.counter.value
  })

  return (
    <div>
      <p>{count}</p>

      <button onClick={()=>dispatch(increment())}>+</button>

      <button onClick={()=>dispatch(decrement())}>-</button>
    </div>
  )
}

export default App