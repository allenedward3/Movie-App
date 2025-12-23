import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../Components';
import { useFetch } from '../Hooks/useFetch';

export const Movielist = ({ title,apiPath}) => {

  const {data : movies}=useFetch(apiPath);

  
  useEffect(() => {
    document.title = title;
  }, [title]);    

  const navigate=useNavigate();
  

  return (
  <div>
  <main className='container'>
    {
      title=="Your Guide to Great Movies" ?(
        <div className="d-flex justify-content-center">
      <div className="bg-body-tertiary p-3 m-3 rounded w-75">
        <h3 className='text-primary'>Welcome to MovieHunt</h3>
        <p className='lead '>A movie website is an online platform where users can explore information about movies, including their trailers, ratings, reviews, cast details, and release dates</p>
        <button className='btn btn-danger' onClick={()=>{navigate("/movies/upcoming")}}>Explore Now</button>
      </div>
      </div>
      ) :("")
    }
    <main className="container d-flex justify-content-center">
    <div className="w-100" style={{ maxWidth: "1000px" }}> 
     <div className='row  row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py-3 '> 
      
          {movies.map( (movie)=>{
            return <Card key={movie.id} movie={movie}/>
          })}
     </div>
     </div>
     </main>
  </main>
  </div>
  )
};