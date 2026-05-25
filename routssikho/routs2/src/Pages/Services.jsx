import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Services() {

  const[cartoon,setcartoons]=useState([])


useEffect(()=>
  {
  fetch(`https://api.sampleapis.com/cartoons/cartoons2D`)
          .then((res) => res.json())
          .then((data) => setcartoons(data))
          
},[])


  return (
    <div className='max-w-5xl rounded-2xl mx-auto grid  m-auto sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 '>
        {cartoon.map((v,i)=>(
          <div key={i} className='p-5 justify-content-center items-center text-center text-black'>
         <Link to={`/service/${v.id}`}> <img src={v.image} alt={v.title} />
          <h2>{v.title}</h2></Link>
          </div>
        ))}
    </div>
  )
}

export default Services
