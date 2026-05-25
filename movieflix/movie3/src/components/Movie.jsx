import React from 'react'

function Movie(props) {
  return (
    <div>
      <img src={`https://image.tmdb.org/t/p/w500/${props.image}`} alt='title' />
      <h2>{props.title}</h2>
    </div>
  )
}

export default Movie
