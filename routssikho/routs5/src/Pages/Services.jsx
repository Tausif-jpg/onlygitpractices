import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Services() {
    const[cartoon,setcartoon]=useState([])

    useEffect(()=>{
        fetch(`https://api.sampleapis.com/cartoons/cartoons2D`)
        .then((res)=>res.json())
         .then((data)=>setcartoon(data))
        .then((data)=>console.log(data))
       
    },[])
  return (
    <div>
      {
        cartoon.map((v ,i)=>(
            <div key={i}>
                  <Link to={`/service/${v.id}`}><img src={v.image} alt={v.title} />
                    <h2>{v.title}</h2></Link>  
            </div>
        ))}
    </div>
  )
}

export default Services
