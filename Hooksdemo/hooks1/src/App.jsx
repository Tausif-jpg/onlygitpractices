import React, { useState, useReducer } from 'react'
import Child from './Child'

function kalu(state, action) {
  switch(action.type) {
    case "incr": return { count: state.count + 5 }
    case "decr": return { count: state.count - 5 }
    case "dive": return { count: state.count / 5 }
    default: return state
  }
}

function App() {

  const [count,setcount] = useState(0)
  const hell = () => setcount(c => c + 2)

  const [state,dispatch] = useReducer(kalu,{count:0})

  return (
    <div>
      {count}
      <br/>
      {state.count}

      <button onClick={hell}>click me</button>
      <button onClick={()=>dispatch({type:"incr"})}>+</button>
      <button onClick={()=>dispatch({type:"decr"})}>-</button>
      <button onClick={()=>dispatch({type:"dive"})}>/</button>

      <Child />
    </div>
  )
}

export default App