import React, { useCallback, useId, useState,useMemo, useReducer } from 'react'
import useTausif from './useTausif'
import Child from './Child'
function myreducer(state,action)
{
  switch(action.type)
  {
    case 'incr':return{...state,count:state.count+1}
    default:
  return state;

  }

}

function App() {
  const [count, setcount] = useState(0)
  const [data, error] = useTausif(`https://fakestoreapi.com/products`)
  const[state,dispatch]=useReducer(myreducer,{count:10})
  //  const handleClick = () => {
  //   console.log("Hello")
  // }

  const handleClick=useCallback(()=>console.log('hellow world'),[])
const expensiveCalc = (num) =>
  {
    console.log("expensiveCalc is called")
    for (let i = 0; i < 100000000; i++){ }
    return num*2
  }
   const id = useId()
    const id2 = useId()

  console.log(id,id2)
const result=useMemo(()=>expensiveCalc(5),[])


  return (
    <div>
    
      <h2>{result}</h2>
      <h2>{count}</h2>
      <button onClick={() => setcount((count) => count + 1)}>click count</button>
      <h2>{state.count}</h2>
      <button onClick={()=> dispatch({type:"incr"})}>button on state</button>

      {<div>
        
        {data?.map((v, i) => (

          < div key={i} >
            <img src={v.image} alt={v.title} />
            {v.title}
            {v.price}
          </div>

        ))}
      </div> }
        <Child fun={handleClick} />

    </div >
  )
}

export default App
