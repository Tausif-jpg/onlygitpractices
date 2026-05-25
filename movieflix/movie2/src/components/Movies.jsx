import React from 'react'

function Movies({key,image,name}) {
    uses
  return (
    <div>
     <img src={`https://image.tmdb.org/t/p/w500/${image}`} alt='title'/>
     <h3>{name}</h3>
    </div>
  )
}

export default Movies
