import React from 'react'

function Movie({image,title}) {
    
  return (
    <div className=' p-5' >
      <img src={`https://image.tmdb.org/t/p/w500/${image}`} alt='title' />
      <h3>{title}</h3>
      
    </div>
  )
}

export default Movie
