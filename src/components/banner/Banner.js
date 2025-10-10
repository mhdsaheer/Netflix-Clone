import React, { useEffect, useState } from 'react';
import { API_KEY, imageUrl } from '../../constants/constants';
import axios from '../../axios';
import './Banner.css';

function Banner() {
  const [movies, setMovies] = useState([]);
  const [randomIndex, setRandomIndex] = useState(null);

  useEffect(() => {
    axios.get(`trending/all/week?api_key=${API_KEY}&language=en-US`).then((response) => {
      if (response.data.results && response.data.results.length > 0) {
        console.log(response.data.results);
        setMovies(response.data.results);
        setRandomIndex(Math.floor(Math.random() * response.data.results.length));
      } else {
        console.error("No movie data found in the response.");
      }
    }).catch((error) => {
      console.error("Error fetching movie data:", error);
    });
  }, []);

  const selectedMovie = randomIndex !== null ? movies[randomIndex] : null;

  return (
    <div
      style={{ backgroundImage: `url(${selectedMovie ? imageUrl + selectedMovie.backdrop_path : ""})` }}
      className='banner'>
      <div className='content'>
        <h1 className='title'>{selectedMovie ? selectedMovie.title : ""}</h1>
        <div className='banner-buttons'>
          <button className='button'>Play</button>
          <button className='button'>My list</button>
        </div>
        <h1 className='description'>{selectedMovie ? selectedMovie.overview : ""}</h1>
      </div>
      <div className="fade_bottom"></div>
    </div>
  );
}

export default Banner;
