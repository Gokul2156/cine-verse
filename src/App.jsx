import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/Login"
import HomePage from "./components/HomePage"
import Signup from "./components/Signup"
import Favorites from "./components/Favorites"
// import SearchResults from "./components/SearchResults"
import MovieInfo from "./components/MovieInfo"
import TrendingMovieInfo from "./components/TrendingMovieInfo"
import PopularMovieInfo1 from "./components/PopularMovieInfo"
import SearchResults from "./components/SearchResults"
import SearchMovieInfo from "./components/SearchMovieInfo"
import FavoritesInfo from "./components/FavoritesInfo"
import ForgotPassword from "./components/ForgotPassword"






function App() {


  return (
   <BrowserRouter>
   <Routes>

    <Route path="/" element={<HomePage/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/movieInfo" element={<MovieInfo/>}/>
    <Route path="signup" element={<Signup/>}/>
    <Route path="/trending/:id" element={<TrendingMovieInfo/>}/>
    <Route path="/popular/:id" element={<PopularMovieInfo1/>}/>
    <Route path="/search" element={<SearchResults/>}/>
    <Route path="/searchinfo/:id" element={<SearchMovieInfo/>}/>
   <Route path="fav" element={<Favorites/>}/>
   <Route path="favinfo/:id" element={<FavoritesInfo/>}/>
   <Route path="/forgotpassword" element={<ForgotPassword/>}/>
   <Route path="*" element={<h2>404-Page Not Found</h2>}/>
   


   </Routes>
   </BrowserRouter>


 


  )
}

export default App
