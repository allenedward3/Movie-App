import React, { useEffect } from 'react'
import {  useSearchParams } from 'react-router-dom'
import { useFetch } from '../Hooks/useFetch'
import { Card } from '../Components'

export const Search = ({apiPath}) => {

  const [searchParams] =useSearchParams()
  const queryTerm =searchParams.get("q")
  const {data:movies} =useFetch(apiPath,queryTerm)

  useEffect( () =>{
    document.title =`Search Result For ${queryTerm}`
  } ,[queryTerm] )
  console.log(queryTerm)
  return (
    <main className='container'>
        <h5>    { movies.length===0 ? `No Result found for ${queryTerm} `: `Results for ${queryTerm}` }</h5>
      <div className='d-flex justify-content-center'>
       <div className="w-100 " style={{ maxWidth: "1000px" }}> 
           <div className='row  row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py-3 '> 
            
                {movies.map( (movie)=>{
                  return <Card key={movie.id} movie={movie}/>
                })}
           </div>
           </div>
           </div>
    </main>
   
  )
}

