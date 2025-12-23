import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import images from "../assets/images.png"
import '../App.css'; 

export const Moviedetails = () => {

  const params=useParams()
 
   const[movie,setMovie] =useState([])
   const[error,setError] =useState (null)
   const key =import.meta.env.VITE_API_KEY;
   const url=`https://api.themoviedb.org/3/movie/${params.id}?api_key=${key}`

       useEffect( ()=>{
           const fetchdata = async()=>{
               try{
                   const response =await fetch(url)
                   if(!response.ok){
                       throw new Error("Error while feetching data")
                   }
                   const json=await response.json()
                   setMovie(json)
                   console.log(json)
                   
               }
               catch(err){
                  setError(err.message)
               }
              
           }
           fetchdata();
       },[])


   useEffect( () =>{
      document.title =`${movie.title}`
   } )
  const image=movie.poster_path ? `https://image.tmdb.org/t/p/original${movie.poster_path}`: images ;
  return (
    <main className='container'>
    <div className='row'>
      
      <div className='col-12 col-md-4 col-lg-3 mb-4 mb-md-0'>
        <img 
          src={image} 
          className='img-fluid w-100' 
          style={{ maxWidth: '300px' }} 
          alt={movie.title}
        />
      </div>
      
      
      <div className='col-12 col-md-8 col-lg-9'>
      
        <h1 className='text-primary'>{movie.title}</h1>
        <p className='mt-3 text-sm-start'>{movie.overview}</p>
        {movie.genres && (
          <div className='d-flex flex-wrap gap-2'>
            {movie.genres.map((genre) => (
              <span key={genre.id} className='badge bg-danger'>
                {genre.name}
              </span>
            ))}
          </div>
        )}
        <p className='mt-2'>
            <i className='bi bi-star-fill text-warning'></i>{movie.vote_average} |<i className='bi bi-people-fill text-sucess me-2'></i>{movie.vote_count}
        </p>
        <table className='table table-bordered w-50 mt-2'>
            <tbody>
                <tr>
                    <th >Runtime</th>
                    <td>{movie.runtime}</td>
                </tr>
                <tr>
                    <th>Release</th>
                    <td>{movie.release_date}</td>
                </tr>
                <tr>
                    <th>revenue</th>
                    <td>{movie.revenue}</td>
                </tr>
            </tbody>
        </table>
        <a className='btn btn-warning ' target="_blank" href={`https://www.imdb.com/title/${movie.imdb_id}/`}>{""}View in IMDB</a>
      </div>
    </div>
  </main>
  )
}
