import React, { useEffect, useState } from 'react';
import './Home.css';

import Navbar from '../../components/Navbar/Navbar';
import TitleCards from '../../components/TitleCards/TitleCards';

import {
  requests,
  imageBaseUrl
} from '../../api/tmdb';

const Home = () => {

  const [movies, setMovies] = useState([]);

  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const response = await fetch(requests.fetchTrending);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        setMovies(data.results);

      } catch (error) {

        console.error("Error fetching movies:", error);

      }

    };

    fetchMovies();

  }, []);


  return (
    <div className="home">

      <Navbar />

      {/* HERO */}

      {movies.length > 0 && (

        <div className="hero">

          <img
            src={`${imageBaseUrl}${movies[0].backdrop_path}`}
            alt={movies[0].title || movies[0].name}
            className="banner-img"
          />

          <div className="hero-caption">

            <h1>
              {movies[0].title || movies[0].name}
            </h1>

            <p>
              {movies[0].overview}
            </p>

            <div className="hero-btns">

              <button className="btn">
                ▶ Play
              </button>

              <button className="btn dark-btn">
                ⓘ More Info
              </button>

            </div>

          </div>

        </div>

      )}


      {/* MOVIE ROWS */}

      <TitleCards
        title="Trending Now"
        fetchUrl={requests.fetchTrending}
      />

      <TitleCards
        title="Popular Movies"
        fetchUrl={requests.fetchPopular}
      />

      <TitleCards
        title="Top Rated"
        fetchUrl={requests.fetchTopRated}
      />

      <TitleCards
        title="Action Movies"
        fetchUrl={requests.fetchActionMovies}
      />

      <TitleCards
        title="Comedy Movies"
        fetchUrl={requests.fetchComedyMovies}
      />

      <TitleCards
        title="Horror Movies"
        fetchUrl={requests.fetchHorrorMovies}
      />

      <TitleCards
        title="Romance Movies"
        fetchUrl={requests.fetchRomanceMovies}
      />

      <TitleCards
        title="Upcoming Movies"
        fetchUrl={requests.fetchUpcoming}
      />

    </div>
  );
};

export default Home;