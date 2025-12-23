import React from 'react'
import { Routes, Route } from 'react-router-dom';
import { Moviedetails, Movielist, Notfound, Search } from '../Pages'

const AllRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={ <Movielist title="Your Guide to Great Movies" apiPath="movie/now_playing"/>}/>
        <Route path="/movies/popular" element={ <Movielist title="Popular Movies" apiPath="movie/popular"/>}/>
        <Route path="/movies/top" element={ <Movielist title="Top Movies" apiPath="movie/top_rated"/>}/>
        <Route path="/movies/upcoming" element={ <Movielist title="Upcoming Movies" apiPath="movie/upcoming" />}/>
        <Route path="/movie/:id" element={ <Moviedetails/>}/>
        <Route path="search" element={ <Search apiPath="search/movie"/>}/>
        <Route path="*" element={ <Notfound/>}/>
    </Routes>
  )
}

export default AllRoutes
