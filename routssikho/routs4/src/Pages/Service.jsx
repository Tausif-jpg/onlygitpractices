import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Service() {
  const[cartoon,setcartoon]=useState({})
  const {id}=useParams()
  useEffect(()=>{
    fetch(`https://api.sampleapis.com/cartoons/cartoons2D/${id}`)
    .then((res)=>res.json())
    .then((data)=>setcartoon(data))
  },[id])
  return (
    <div>
      <img src={cartoon.image} alt={cartoon.title} />
      <h2>{cartoon.title}</h2>
        
      
    </div>
  )
}

export default Service
