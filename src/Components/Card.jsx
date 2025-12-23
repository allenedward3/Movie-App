import React from 'react'
import { Link } from 'react-router-dom'
import images from '../assets/images.png'
import '../App.css'; 


export const Card = ({movie}) => {
  const{title,id,poster_path,vote_average} =movie;
 
  const image=poster_path ? `https://image.tmdb.org/t/p/original${poster_path}`: images ;


  return (
   <div className='col d-flex'>
    <div className="card shadow-sm" title={title}>
     <img src= {image} className="card-img-top" alt="..."/> 
     <div className="card-body d-flex flex-column">
     <h5 className="card-title text-success-emphasis">{title}</h5>
     <p  className="card-text card-description">{movie.overview}</p>
     <div className='mt-auto d-flex justify-content-between align-items-center'>
      <Link to={`/movie/${id}`} className='btn btn-outline-warning'>Read More</Link>
    
    <small>
      <i className='bi bi-star-fill text-warning'></i>
      {movie.vote_average} | {movie.vote_count}
    </small>
    </div>
  </div>
</div>
</div>

    
  )
}

