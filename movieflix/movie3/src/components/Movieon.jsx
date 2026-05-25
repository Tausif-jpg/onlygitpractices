import React, { useEffect, useState } from 'react'
import Movie from './Movie.jsx'
function Movieon() {
const[timeWindow,settimswindow]=useState('day')
const[movie,setmovie]=useState([])

const fetchdata=async (url)=>{
    try{
        const res=await fetch(url);
        const data= await res.json();
        setmovie(data.results);
        console.log(data.results)
    }
    catch(err){
        console.log(err)
    }
}

useEffect(()=>{
    fetchdata(`https://api.themoviedb.org/3/trending/movie/${timeWindow}?api_key=aef414ec2396be6ed2ccac78df781134`)
},[timeWindow])


return (
    <div>
        <div><select onChange={(e)=>settimswindow(e.target.value)}>
            <option value='day'>day</option>
            <option value='week'>week</option>
        </select>
</div><span>
    {movie.map((v, i)=>(
        <Movie  key={i}
                image={v.poster_path}
                title={v.title}
        />
    ))}
</span>

    </div>
  )
}

export default Movieon
