// import React from 'react'
// import { useReducer } from 'react'
// import { useState } from 'react'
// import useTausif from './useTausif'

// function App() {
//   const[count,setcount]=useState(0)
//   const[state,dispatch]=useReducer(reducer,{count:10})
//   const[data,error]=useTausif(`https://lms.thecleverroots.com/api/v1/admin/students`)
//   console.log(data);
//   // console.log(error);
//   const cheq=()=>setcount((count)=>count+1)

// function reducer(state,action)
// {
//   switch(action.type)
//   {
//     case "incr":return{count:state.count+1}
//     default:return state
//   }
// }
//   return (
//     <div>
//       {count}<br/>
//       {state.count}
//       <button onClick={cheq}>+</button>
//       <button onClick={()=>dispatch({type:"incr"})}>statecount</button>
//       {data.map((v,i)=>(
//         <div key={v.id}>
//           <h2>{v.email}</h2>
//           <h2>{v.fullname}</h2>
//         </div>
//       ))}
//     </div>
//   )
// }

// export default App






















// // import React from 'react'
// // import { useReducer } from 'react'
// // import { useState } from 'react'

// // function App() {
// //   const[count,setcount]=useState(0)
// //   const[state,dispatch]=useReducer(reducer,{count:10})

// //   const cheq=()=>setcount(count=>count+1)

// //   function reducer(state,action)
// //   {
// //     switch(action.type)
// //     {
// //       case "incr":return{count:state.count+1}
// //       case "dece":return{count:state.count-1}
// //       default: return count
// //     }
// //   }
// //   return (
    
// //     <div>
// //       {count}<br/>
// //       {state.count}
// //     <button onClick={cheq}>+</button>    
// //     <button onClick={()=>dispatch({type:"incr"})}>statecount</button>
// //     </div>
// //   )
// // }

// // export default App


import React, { useReducer, useState } from 'react'
import useTausif from './useTausif'
import Child from './Child'

function reducer(state, action) {
  switch (action.type) {
    case "incr":
      return { count: state.count + 1 }
    default:
      return state
  }
}

function App() {

  const [count, setcount] = useState(0)
  const [state, dispatch] = useReducer(reducer, { count: 10 })

  const [data, error] = useTausif('https://fakestoreapi.com/products');
console.log(data)
  return (
    <div>

      {count}<br />
      {state.count}

      <button onClick={() => setcount(c => c + 1)}>+</button>
      <button onClick={() => dispatch({ type: "incr" })}>
        statecount
      </button>

      <hr />

      {error && <h2>Error Loading Data</h2>}

      {
        data?.map((v,i)=>(
          <div key={id}>{
            <h2>{v.name}</h2>
          }
          </div>
        ))
      }





      {/* {data?.map((v) => (
        <div key={v.id}>
          <h3>{v.fullname}</h3>
          <h3>{v.mobileNumber}</h3>
          <h3>{v.institute_email}</h3>
          <h3>{v.address}</h3>
          <h3>{v.fatherName}</h3>
          <h3>{v.dob}</h3>
          <h3>{v.class}</h3>
          <p>{v.email}</p>
        </div>
      // ))} */}

      <Child />

    </div>
  )
}
// https://lms.thecleverroots.com/api/v1/admin/students
export default App