import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

function Service() {
    const[cartoon,setcartoon]=useState({})
    const {id}=useParams()



useEffect(()=>{
    fetch(`https://api.sampleapis.com/cartoons/cartoons2D/${id}`)
    .then((res)=>res.json())
    .then((data)=>setcartoon(data))
},[])

    return (
    <div>
        <img src={cartoon.image} alt={cartoon.title} />
        <h2>{cartoon.title}</h2>
    </div>
  )
}

export default Service
