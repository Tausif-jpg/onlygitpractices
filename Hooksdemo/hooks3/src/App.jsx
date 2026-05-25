import React from 'react'
import { useReducer } from 'react'
import { useState } from 'react'
import Child from './Child'
import useTausif from './useTausif'

function App() {
  const[count,setcount]=useState(0)
  const puls=()=>setcount((count)=>count+1)
  
  const[state,dispatch]=useReducer(reducer,{count:8})

  function reducer(state,action)
  {
    switch(action.type)
    {
      case "incr" : return {count:state.count+1}
      case "decr" : return {count:state.count-1}
      default : return state
    }
  }

  const[data,error]=useTausif('https://fakestoreapi.com/products');
  console.log(data)
  
  
  return (
    <div>
      {count}<br/>
      {state.count}<br/>
      <button onClick={puls}>+</button><br/>
      <button onClick={()=>dispatch({type:"incr"})}>state count</button>
       <Child />
    </div>
  )
}

export default App
