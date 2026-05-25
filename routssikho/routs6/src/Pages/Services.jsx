import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import {Link} from 'react-router-dom'

function Services() {
  const [cartoons,setcartoons]=useState([])

    useEffect(()=>{
        fetch(`https://api.sampleapis.com/cartoons/cartoons2D`)
        .then((res)=>res.json())
        .then((data)=>setcartoons(data))
    },[])
    return (
    <div>
      {cartoons.map((v,i)=>(
        <div key={v.id}>
       <Link to={`/service/${v.id}`}><img src={v.image} alt={v.title} />
           <h2 style={{color:'red'}}>{v.title}</h2></Link>      
        </div>
      ))}
    </div>
  )
}

export default Services
