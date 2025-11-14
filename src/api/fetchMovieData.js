import axios from 'axios';

// 1. Get your API key from the .env file
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
// 2. Create a function that accepts a movie ID
export const fetchMovieData = async (id) => {
  try {
    // 3. Fetch details, credits, videos, reviews using Promise.all
    const [detailsRes, creditsRes, videosRes, reviewsRes] = await Promise.all([
      axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${id}/reviews?api_key=${API_KEY}`)
    ]);

    // 4. From videos, find the first YouTube trailer
    const trailer = videosRes.data.results.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer'
    );

    // 5. Return all required data as a single object
    return {
      movie: detailsRes.data,                         // Basic details (title, poster, rating, etc.)
      cast: creditsRes.data.cast.slice(0, 5),         // Top 5 cast members
      trailer: trailer || null,                       // YouTube trailer object
      reviews: reviewsRes.data.results.slice(0, 5)    // Top 3 reviews
    };

  } catch (error) {
    console.error('Error fetching movie data:', error);
    throw error;
  }
};
 