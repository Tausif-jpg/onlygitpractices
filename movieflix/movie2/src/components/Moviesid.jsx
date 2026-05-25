import React, { useEffect,useState } from 'react'
import Movies from  './Movies'
function Moviesid() {
const[timeWindow,settimdw]=useState('day')
const[movie,setmovies]=useState([])

const fetchdata=async (url)=>{
  try{
  const res=await fetch(url)
  const data=await res.json()
  
  setmovies(data.results);
  console.log(data.results);
  
  }
  catch(err)
  {
    console.log(err)
  }

}
useEffect(()=>{
  fetchdata(`https://api.themoviedb.org/3/trending/movie/${timeWindow}?api_key=aef414ec2396be6ed2ccac78df781134`)
},[timeWindow])
  return (
    <div>
      <select onChange={(e)=>settimdw(e.target.value)}>
      <option value='day'>day</option>
      <option value='week'>week</option>
      </select><span>
      {   movie.map((v, i)=>(
          <Movies  key={i}
          image={v.poster_path}
          name={v.original_title}

          />
      ))}

      
      </span>

      
    </div>
  )
}

export default Moviesid
