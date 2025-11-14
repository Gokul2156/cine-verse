import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext"
import styles from './Home.module.css'
import './SearchResults.css'
import { Button } from "react-bootstrap";

function Favorites(){

  
    const navigate=useNavigate();
    const{favorites,toggleFavorite,isFavorite}=useFavorites();

    if (favorites.length===0){
        return (
            <>
             <Button className='bi bi-arrow-left-circle-fill' 
        style={{backgroundColor:'transparent',
            border:'0px',
            position:'fixed',

            top: '10px', 
            left: '10px', 
            fontSize: '1.6rem',
             color: '#f5e6e6ff'
        }} onClick={()=>navigate(-1)}></Button>

        <h3 style={{textAlign:'center',color:'white',paddingTop:'4rem',alignItems:'center'}} className={styles.full}>No Favorites Added :(</h3>
            </>
        )
    }
  
    return(
    
        <div className={styles.full} style={{padding:'2rem'}}>

                <Button className='bi bi-arrow-left-circle-fill' 
        style={{backgroundColor:'transparent',
            border:'0px',
            position:'fixed',

            top: '10px', 
            left: '10px', 
            fontSize: '1.6rem',
             color: '#f5e6e6ff'
        }} onClick={()=>navigate(-1)}></Button>


      <div className='search-results-container'>
                    <h3 style={{textAlign:'center',marginTop:'1rem',color:'white'}}>Favorite Movies :)</h3>
                    <hr />
                  <div className={styles.searchmoviegrid}>
                     
                      {favorites.map((movie)=>(
                          <div key={movie.id} className={styles.searchmoviecard}
                           onClick={()=>navigate(`/favinfo/${movie.id}`)}>
                             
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
        </div>
             

    )
}
export default Favorites