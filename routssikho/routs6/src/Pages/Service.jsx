import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import  {useParams,useNavigate} from 'react-router-dom'
function Service() {
    const[cartoon,setcarttoons]=useState({});
    const {id}=useParams();
    const navigate=useNavigate();
    const handlesubmit=()=>{
        if(Number(id) > 23)
            {
                navigate('/')
            }
    }
    useEffect(()=>{
        handlesubmit();
        fetch(`https://api.sampleapis.com/cartoons/cartoons2D/${id}`)
        .then((res)=>res.json())
        .then((data)=>setcarttoons(data))
    },[id])
  return (
    
    <div>
    
        <img src={cartoon.image} alt={cartoon.title} />
        <h2>{cartoon.title}</h2>
      
    </div>
  )
}

export default Service
