import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import styles from './Home.module.css'
import { Button, Card, CardFooter, CardHeader, Modal } from 'react-bootstrap';
import FluidGlass from './FluidGlass';


const MovieInfo = () => {
    const location=useLocation();
    const navigate=useNavigate();

    const[movie,setMovie]=useState(null);
    const[genres,setGenres]=useState([]);
    const[cast,setCast]=useState([]);
    const[trailerKey,setTrailerKey]=useState("");

       const [showTrailer, setShowTrailer] = useState(false);
  
  const handleCloseTrailer = () => setShowTrailer(false);

  function handleShowTrailer() {
    setShowTrailer(true);
   }
   function backtohome(){
    navigate("/")
   }


    useEffect(()=>{
        if(location.state?.movie){
            setMovie(location.state.movie)
            setGenres(location.state.genres || []);
            setCast(location.state.cast || []);
            setTrailerKey(location.state.trailerKey)
        }
    },[]);

    if(!movie) return <p>Loading...</p>

    const backdrop=`https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  return (
    <>
    
    <div className={`${styles.full}`}
    style={{backgroundImage:`url(${backdrop})`,
    backgroundSize:'cover',backgroundPosition:'center',backgroundRepeat:'no-repeat',color:'white',padding:'3em',minHeight:'100vh'}}>

      <Button className='bi bi-arrow-left-circle-fill'
       style={{backgroundColor:'transparent',border:'0px', position:'fixed',top:'10px',left:'10px',fontSize:'1.6rem',color:'#f5e6e6ff'}} onClick={backtohome}></Button>
      
       <h1 style={{marginTop:'0.8rem'}}>{movie.title}</h1>
       <hr />
      <p>{movie.overview}</p>
      <p>Genres🎭: {genres.map(g => g.name).join(", ")}</p>



      <p>Rating⭐: {movie.vote_average}</p>

      {trailerKey &&(
        <button onClick={handleShowTrailer}
        className='bi bi-google-play'
        style={{padding:'0.6rem 1.2rem',backgroundColor:'#8f1515ff',color:'white'
        ,borderRadius:'8px',marginTop:'1rem',cursor:'pointer'}}>
          Play Trailer
        </button>
      )}


      <h3 style={{marginBottom:'1rem', marginTop:'1rem'}}>Top Cast:</h3> 

        <div style={{display:'flex',flexWrap:'wrap',gap:'1rem'}}>
          {cast.map(actor=>(
            <Card key={actor.id} style={{width:'180px',textAlign:'center'}}>
               <CardHeader>
                <img src={actor.profile_path? `https://image.tmdb.org/t/p/w185${actor.profile_path}` 
                : 'https://via.placeholder.com/100x150?text=No+Image'} alt={actor.name} style={{width:'100%',borderRadius:'10px'}} />
               </CardHeader>

              <CardFooter><p style={{fontSize:'1rem',margin:'0'}}>
                {actor.name}
                </p></CardFooter>


          </Card>
          ))}
         </div>


         <Modal  show={showTrailer} onHide={handleCloseTrailer} size='lg'>
                 <Modal.Header closeButton>
                   <Modal.Title>OFFICIAL TRAILER</Modal.Title>
                 </Modal.Header>
                 <Modal.Body>
                   {trailerKey ? (<div style={{ width: "100%", maxWidth: "1000px", height: "500px" }}>
                     <iframe  width="100%" height="100%" src={`https://www.youtube.com/embed/${trailerKey}`} title='Trailer' allowFullScreen frameborder="0"></iframe></div>
                   ) : (<p>No official trailer available</p>)}
                 </Modal.Body>
               </Modal>
         
          
        
     
    </div>
    </>
  )
}

export default MovieInfo
