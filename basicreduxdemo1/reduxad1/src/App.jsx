import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increament, decreament, increamentbyamount } from './redux/reducer'

function App() {

  const dispatch = useDispatch()

  // store se value lena
  const count = useSelector((state) => state.leftcounter.value)

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h1>Redux Counter App</h1>

      <h2>{count}</h2>

      <button onClick={() => dispatch(increament())}>
        +
      </button>

      <button onClick={() => dispatch(decreament())}>
        -
      </button>

      <button onClick={() => dispatch(increamentbyamount(5))}>
        +5
      </button>

    </div>
  )
}

export default App