import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Navigate, useNavigate } from 'react-router-dom';
import styles from './Home.module.css'
import Image from 'react-bootstrap/Image';
import { useEffect, useState } from 'react'; 
import axios from 'axios';
import Badge from 'react-bootstrap/Badge';
import Stack from 'react-bootstrap/Stack';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import Modal from 'react-bootstrap/Modal';
import MovieInfo from './MovieInfo';
import TrendingMovies from './TrendingMovies';
import PopularMovies from './PopularMovies';
import SearchBar from './SearchBar';
import GenreDropdown from './GenreDropdown';
import SearchResults from './SearchResults';


function HomePage(){
    const API_KEY=import.meta.env.VITE_TMDB_API_KEY;
   const navigate=useNavigate()
   const [movie, setMovie] = useState(null);
   
  
 
   const[selectedMovie,setSelectedMovie]=useState(null)
  


   useEffect(()=>{
    async function fetchPopularMovies(){
        const res=await axios.get( `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`);
           const randomIndex = Math.floor(Math.random() * res.data.results.length);
        const selectedMovie=res.data.results[randomIndex];
        setMovie(selectedMovie)
      };
      fetchPopularMovies();
    },[]);

     async function handleMoreInfo(movie){

        setSelectedMovie(movie)

          const detailsRes=await axios.get(`https://api.themoviedb.org/3/movie/${movie.id}?api_key=${API_KEY}`)
          const genres=detailsRes.data.genres
        const credits=await axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/credits?api_key=${API_KEY}`)
        const cast=credits.data.cast.slice(0,6);

        navigate("/movieInfo",{
          state:{
            movie:movie,
            genres:genres,
            cast:cast,
            trailerKey:trailerKey
          }
        })
     }
    
        

 
   const posterUrl = movie ? `https://image.tmdb.org/t/p/w780${movie.poster_path}` : '';

   useEffect(()=>{
   async function fetchTrailer(){

    if(movie){

      const res=await axios.get(`https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`)
   
    const officialTrailer=res.data.results.find(video=>video.type==="Trailer" && video.official===true);

    if(officialTrailer){
      setTrailerKey(officialTrailer.key);
    }
    }
    
   };
  fetchTrailer();
},[movie]);

   const [showTrailer, setShowTrailer] = useState(false);
   const[trailerKey,setTrailerKey]=useState("")
  const handleCloseTrailer = () => setShowTrailer(false);

  function handleShowTrailer() {
    setShowTrailer(true);
   }

   
   const[searchQuery,setSearchQuery]=useState("")
   const[searchResults,setSearchResults]=useState([]);

   const handleSearch=async()=>{
    if(!searchQuery.trim()) return;

    try{
      const res= await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchQuery}`
      );
      console.log("searching for",res.data.results);
      setSearchResults(res.data.results)
    }
    catch (error){
      console.error("Error searching movies",error)
    }
   };
  
   
   async function handleGenreSelect(genreId,genreName){
    try {
      const res = await axios.get(
      `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
    );
    setSearchResults(res.data.results);
    console.log(`Fetched movies for ${genreName}:`,res.data.results )
      
    } catch (error) {
      console.error("Error fetching genre movies",error)
    }
   }

   

  


    return(
      <>
         <div className={styles.full}>
        <div className=" mt-0">

           



    {/* <Navbar expand="lg" className={`bg-body-tertiary ${styles.customNavbar}`}> */}
    <Navbar expand="lg" className={styles.customNavbar}>
      <Container fluid>

         <a className="navbar-brand" href="#">
      <img src="https://pngimg.com/d/clapperboard_PNG8.png" alt="Logo" width="40" height="40" class="d-inline-block align-text-top"/>
     {/* <span style={{display:'inline-flex', marginLeft:7}}><h3> CINE VERSE</h3></span> */}
      <Navbar.Brand className={styles.brandText}>CINE VERSE</Navbar.Brand>
    </a>
        
       
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px', marginLeft:50}}
            
          >
            
           <div style={{paddingRight:191, justifyContent:'space-evenly'}}>
            <Nav justify variant="tabs" defaultActiveKey="/">
      <Nav.Item>
        <Nav.Link href="/" className={styles.navLink}>Home</Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link eventKey="link-1" className={styles.navLink}
         onClick={()=>navigate('/fav')}>Favorites</Nav.Link>
      </Nav.Item>
     
      
    </Nav>
    </div>
         
          </Nav>
         
            <Button variant="outline-danger" onClick={()=>navigate("/login")}>Logout</Button>
          
        </Navbar.Collapse>
      </Container>
    </Navbar>

      <br /><br />  

<div className={styles.hero}>
        {movie && (
         <>
      <img src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`} alt="Poster" className={styles.heroImage} style={{backgroundPosition:'center',backgroundSize:'contain'}}/>
      <div className={styles.heroContent}>
        <h2>{movie.title}</h2>
        <p>{movie.overview}</p>
        <button className='bi bi-google-play' onClick={handleShowTrailer}> Play Trailer</button>
        <button className='outline-danger' onClick={()=>handleMoreInfo(movie)}>More Info</button>
      </div>
    </>
    )}
</div>

<div className='d-flex justify-content-center 
align-items-center gap-0 mt-1 mb-2' style={{width:'100%'}}>
<SearchBar 
   searchQuery={searchQuery}
   setSearchQuery={setSearchQuery}
   onSearch={handleSearch}
   />
<GenreDropdown onSelectGenre={handleGenreSelect}/>
</div>

<SearchResults results={searchResults} 
onSelectMovie={()=>setSelectedMovie(movie)}/>









<TrendingMovies/>

<PopularMovies/>


    
      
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

export default HomePage