import React, { useEffect, useState } from 'react'
import styles from './Home.module.css'
import axios from 'axios';
import { Card, CardBody, CardFooter } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

const TrendingMovies = () => {
   const API_KEY=import.meta.env.VITE_TMDB_API_KEY;
   const navigate=useNavigate();

     const[trendingMovies,setTrendingMovies]=useState([]);
    
     useEffect(()=>{
         fetchTrendingMovies();
        },[])
     
      async function fetchTrendingMovies(){
         try {
           const res=await axios.get(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`)
             const shuffled = res.data.results.sort(() => 0.5 - Math.random());
               setTrendingMovies(shuffled.slice(0, 6));
         
         } catch (error) {
           console.error("Error fetching trending movies",error)
         }
        }

        async function handleMovieClick(movie){
      navigate(`/trending/${movie.id}`,{
        state:{
          movie:movie
        }
      })
      
    }

const { toggleFavorite, isFavorite } = useFavorites();


     

  return (
    <div className={`${styles.full} ${styles.trendingsection}`} >
        <h3 style={{color:'white', padding:'1rem'}}>Top - Trending Movies🔥</h3>
      <div className={styles.moviegrid}>
        {trendingMovies.slice(0,6).map((movie)=>{
            return(
                <Card key={movie.id} className={styles.moviecard}>
                  
              <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
              alt={movie.title} className={styles.poster}
              onClick={()=>handleMovieClick(movie)}
              style={{cursor:'pointer'}}/>
                 
                  
                    <div className={styles.movieinfooverlay}>
                        <div className={styles.movietitle}>{movie.title}</div>
                                <div className={styles.moviefooter}>
                                    <span style={{color:'white'}} className='rating'>⭐{movie.vote_average}</span>
                                     <i className={`bi bi-heart-fill ${styles.hearticon}`} 
                                     onClick={(e)=>{
                                      e.stopPropagation();
                                      toggleFavorite(movie)
                                     }}
                                     style={{color: isFavorite(movie.id) ? 'red':'white'}}></i>
                                </div>
                   </div>
                </Card>
            )
        })}
      </div>
    </div>
  )
}

export default TrendingMovies
