import { useEffect, useState } from 'react';
import '../styles/_Spotify.css';
import { LetterBoxdIcon } from './_icons';
const myApi = 'https://ronkiehn-dev.vercel.app';

const LastWatched = () => {
  const [movie, setMovie] = useState(null); 

  useEffect(() => {
    const fetchLetterboxdMovie = async () => {
      try {
        const response = await fetch(`${myApi}/api/letterboxd`);
        const movieData = await response.json();
        setMovie(movieData[0]);
      } catch (error) {
        console.error('Error fetching Letterboxd movie data:', error);
      }
    };

    fetchLetterboxdMovie();

  }, []);

  return (
    <div className="spotify-container">
        {movie && (
          <div className='other-stuff'>
            <div className="playing-text">
              <LetterBoxdIcon />
              Last watched
            </div>
          <div className="letterboxd-movie">
            <img src={movie.posterImage} alt={movie.movieTitle} />
            <div className="movie-info">
              <p><strong>{movie.movieTitle}</strong></p>
              <p>{movie.starRating} Stars</p>
              <p>Watched on {movie.watchedDate}</p>
            </div>
            
          </div>
          </div>
        )}
      </div>
   
  );
};

export default LastWatched;
