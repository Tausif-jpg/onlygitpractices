import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
function Services() {
  const[cartoon,setcartoons]=useState([])
  
  useEffect(()=>{
    fetch(`https://api.sampleapis.com/cartoons/cartoons2D`)
    .then((res) => res.json())
    .then((data) => setcartoons(data))
    

  },[])
  return (
    <div className='max-w-5xl mx-auto rounded-2xl grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
      {cartoon.map((v,i)=>(
        <div key={i} className='text-black text-center m-auto p-5 justify-content-center items-center'>
       <Link to={`/service/${v.id}`} >  <img src={v.image} alt={v.title} />
          {v.title}</Link>
        </div>
      ))}
    </div>
  )
}

export default Services
