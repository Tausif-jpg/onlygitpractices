import React, { useState } from 'react'
import { useEffect } from 'react'
import Movie from './Movie'

function Moviescount() {
  
const[timeWindow,setwindow]=useState('day')
const[movi,setmovie]=useState([])

const fetchdata=async (url)=>{

            try{
                    const res=await fetch(url)
                    const data=await res.json()
                    console.log(data.results)
                    setmovie(data.results)

            }
            catch(err)
            {
                console.log(err)
            }


}
    useEffect(()=>{
        fetchdata(`https://api.themoviedb.org/3/trending/movie/${timeWindow}?api_key=aef414ec2396be6ed2ccac78df781134`)
    },[timeWindow]
)
  console.log(movi)
    return (
        
    <div>
        
        <select onChange={ (e)=>setwindow(e.target.value)}>
        <option value="day">day</option>
        <option value="week">week</option>
        </select>
       <div className='Moviescount  grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
    {movi.map((v, i)=>(
      <Movie key={i}  
      image={v.poster_path}
      title={v.title}
                    />    
      ))}
      </div> 
    </div>
  )
}

export default Moviescount
