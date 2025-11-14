
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './Home.module.css'
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Card, CardFooter, CardHeader, Modal } from 'react-bootstrap';



const PopularMovieInfo1 = () => {

      const API_KEY=import.meta.env.VITE_TMDB_API_KEY;
    
        const location=useLocation();
        const navigate=useNavigate();
    
        const [movie,setMovie]=useState(null)
        const[genres,setGenres]=useState([])
        const[cast,setCast]=useState([])
    
        const[showTrailer,setShowTrailer]=useState(false)
        const[trailerKey,setTrailerKey]=useState('')
    
        function handleCloseTrailer(){
            setShowTrailer(false)
        }
    
        const handleShowTrailer=()=>setShowTrailer(true);
    
        function backtohome(){
            navigate('/');
        }
    
        useEffect(()=>{
            if(location.state?.movie){
                const basicMovieDetails=location.state.movie
                setMovie(basicMovieDetails)
            }
    
        },[location.state?.movie])
    
        useEffect(()=>{
            if (!movie) return;
    
            async function fetchMovieDetails(){
                try {
                    const detailsRes=await axios.get(
                        `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${API_KEY}`
                    );
    
                   setGenres(detailsRes.data.genres);
                   
                   const creditsRes=await axios.get(
                    `https://api.themoviedb.org/3/movie/${movie.id}/credits?api_key=${API_KEY}`
                   )
                   setCast(creditsRes.data.cast.slice(0,6))
    
                   const videoRes=await axios.get(
                    `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=${API_KEY}`
                   )
    
                   const officialTrailer=videoRes.data.results.find(
                    (video)=>video.type==="Trailer" && video.official===true)
    
                    if(officialTrailer) setTrailerKey(officialTrailer.key);
                } catch (error) {
                    console.error("Error fetching details",error)
                }
            }
            fetchMovieDetails();
        },[movie]);
    
        if (!movie) return <p>Loading...</p>
    
        const backdrop=`https://image.tmdb.org/t/p/original${movie.backdrop_path}`

        const languageMap = {
  aa: "Afar",
  ab: "Abkhazian",
  ae: "Avestan",
  af: "Afrikaans",
  ak: "Akan",
  am: "Amharic",
  an: "Aragonese",
  ar: "Arabic",
  as: "Assamese",
  av: "Avaric",
  ay: "Aymara",
  az: "Azerbaijani",
  ba: "Bashkir",
  be: "Belarusian",
  bg: "Bulgarian",
  bi: "Bislama",
  bm: "Bambara",
  bn: "Bengali",
  bo: "Tibetan",
  br: "Breton",
  bs: "Bosnian",
  ca: "Catalan",
  ce: "Chechen",
  ch: "Chamorro",
  co: "Corsican",
  cr: "Cree",
  cs: "Czech",
  cu: "Church Slavic",
  cv: "Chuvash",
  cy: "Welsh",
  da: "Danish",
  de: "German",
  dz: "Dzongkha",
  ee: "Ewe",
  el: "Greek",
  en: "English",
  eo: "Esperanto",
  es: "Spanish",
  et: "Estonian",
  eu: "Basque",
  fa: "Persian",
  ff: "Fulah",
  fi: "Finnish",
  fj: "Fijian",
  fo: "Faroese",
  fr: "French",
  ga: "Irish",
  gl: "Galician",
  gn: "Guarani",
  gu: "Gujarati",
  gv: "Manx",
  ha: "Hausa",
  he: "Hebrew",
  hi: "Hindi",
  ho: "Hiri Motu",
  hr: "Croatian",
  ht: "Haitian",
  hu: "Hungarian",
  hy: "Armenian",
  hz: "Herero",
  ia: "Interlingua",
  id: "Indonesian",
  ie: "Interlingue",
  ig: "Igbo",
  ii: "Sichuan Yi",
  ik: "Inupiaq",
  io: "Ido",
  is: "Icelandic",
  it: "Italian",
  iu: "Inuktitut",
  ja: "Japanese",
  jv: "Javanese",
  ka: "Georgian",
  kk: "Kazakh",
  kl: "Kalaallisut",
  km: "Khmer",
  kn: "Kannada",
  ko: "Korean",
  kr: "Kanuri",
  ks: "Kashmiri",
  ku: "Kurdish",
  kv: "Komi",
  kw: "Cornish",
  ky: "Kyrgyz",
  la: "Latin",
  lb: "Luxembourgish",
  lo: "Lao",
  lt: "Lithuanian",
  lv: "Latvian",
  mg: "Malagasy",
  mk: "Macedonian",
  ml: "Malayalam",
  mn: "Mongolian",
  mr: "Marathi",
  ms: "Malay",
  mt: "Maltese",
  my: "Burmese",
  nb: "Norwegian Bokmål",
  ne: "Nepali",
  nn: "Norwegian Nynorsk",
  no: "Norwegian",
  oc: "Occitan",
  om: "Oromo",
  or: "Oriya",
  os: "Ossetian",
  pa: "Punjabi",
  pl: "Polish",
  ps: "Pashto",
  qu: "Quechua",
  rm: "Romansh",
  rn: "Kirundi",
  ro: "Romanian",
  ru: "Russian",
  rw: "Kinyarwanda",
  se: "Northern Sami",
  sg: "Sango",
  si: "Sinhala",
  sk: "Slovak",
  sl: "Slovenian",
  sm: "Samoan",
  sn: "Shona",
  so: "Somali",
  sq: "Albanian",
  sr: "Serbian",
  ss: "Swati",
  st: "Southern Sotho",
  su: "Sundanese",
  sv: "Swedish",
  sw: "Swahili",
  ta: "Tamil",
  te: "Telugu",
  tg: "Tajik",
  th: "Thai",
  ti: "Tigrinya",
  tk: "Turkmen",
  tl: "Tagalog",
  tn: "Tswana",
  to: "Tonga",
  tr: "Turkish",
  ts: "Tswana",
  tt: "Tatar",
  ug: "Uighur",
  uk: "Ukrainian",
  ur: "Urdu",
  vi: "Vietnamese",
  vo: "Volapük",
  wa: "Walloon",
  wo: "Wolof",
  xh: "Xhosa",
  yi: "Yiddish",
  zu: "Zulu"
};

    

  return (
   <div className={styles.full}
    style={{backgroundImage:`url(${backdrop})`,
    backgroundSize:'cover',
    backgroundPosition:'center',
    backgroundRepeat:'no-repeat',
    color:'white',
    padding:'3em',
    minHeight:'100vh'
    }}>
        <Button className='bi bi-arrow-left-circle-fill' 
        style={{backgroundColor:'transparent',
            border:'0px',
            position:'fixed',

            top: '10px', 
            left: '10px', 
            fontSize: '1.6rem',
             color: '#f5e6e6ff'
        }} onClick={backtohome}></Button>

        <h1>{movie.title}</h1>
        <hr />
        <p>{movie.overview}</p>

        <p>Genres🎭: {genres.map(g => g.name).join(", ")}</p>

        <p>Rating⭐:{movie.vote_average}</p>
         <p>Release Date: {movie.release_date}</p>
        <p>Language: {languageMap[movie.original_language] || movie.original_language}</p>

        {trailerKey &&(
            <button onClick={handleShowTrailer} className='bi bi-google-play'
             style={{padding:'0.6rem 1.2rem',
                 backgroundColor: '#8f1515ff', 
                 color: 'white',
                  borderRadius: '8px', 
                 marginTop: '1rem',
                  cursor: 'pointer'
             }}>Play Trailer</button>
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
                     <iframe  width="100%" height="100%" src={`https://www.youtube.com/embed/${trailerKey}`} title='Trailer' allowFullScreen frameBorder="0"></iframe></div>
                   ) : (<p>No official trailer available</p>)}
                 </Modal.Body>
               </Modal>
         
      
    </div>
  )
}

export default PopularMovieInfo1
