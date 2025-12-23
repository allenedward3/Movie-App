import React, { useEffect, useState } from 'react'

export const useFetch = (apiPath ,queryTerm ="") => {
    const[data,setData] =useState ([]);
    const[error,setError] =useState (null)
    const[loading,setLoading]=useState(false)
    const key =import.meta.env.VITE_API_KEY;
    const url=`https://api.themoviedb.org/3/${apiPath}?api_key=${key}&query=${queryTerm}`
   
    useEffect( ()=>{
        const fetchdata = async()=>{
            setLoading(true); 

            try{
                const response =await fetch(url)
                if(!response.ok){
                    throw new Error("Error while feetching data")
                }
                const json=await response.json()
                setData(json.results)
            }
            catch(error){
                setError(error.message)

            }
            finally{
                setLoading(false)
            }
        }
        fetchdata();
    },[url])

    return{data,error,loading}
}