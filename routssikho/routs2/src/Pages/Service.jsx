import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Service() {
  const[cartoon,setcartton]=useState({})
  const {id} = useParams()
  const navigat=useNavigate()
  const handleRoute=()=>{
    if(id > 23){
      navigat('/*')
    }
  }
  console.log(id);
  useEffect(()=>{
    handleRoute()
    fetch(`https://api.sampleapis.com/cartoons/cartoons2D/${id}`)
    .then ((res)=>res.json())
    .then ((data)=>setcartton(data))
    .catch((err)=>console.log(err))
  },[id])
  return (
    <div>
     <img src={cartoon.image} title={cartoon.title}/>
     <h2>{cartoon.title}</h2> 
    </div>
  )
}

export default Service
