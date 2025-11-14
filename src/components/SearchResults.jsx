import { useEffect, useState } from 'react'
import styles from './Home.module.css'
import axios from 'axios'
import SearchMovieInfo from './SearchMovieInfo'
import './SearchResults.css'
import { useNavigate } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'


function SearchResults({results}){
    const navigate=useNavigate()
    const movieWithPoster=results.filter(movie=>movie.poster_path)

    const{favorites,toggleFavorite,isFavorite}=useFavorites();


    return(
        
     <div className='search-results-container'>
            <div className={styles.searchmoviegrid}>
               
                {results.filter(movie=>movie.poster_path).map((movie)=>(
                    <div key={movie.id} className={styles.searchmoviecard}
                     onClick={()=>navigate(`/searchinfo/${movie.id}`)}>
                       
                            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                            alt={movie.title}  className={styles.searchmovieposter} />
                           
                           <div className={styles.searchmovieinfooverlay}>
                            <div className='search-title'>{movie.title}</div>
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
                    </div>
                    
                ))}
            </div>
       



     </div>
    )
}
export default SearchResults