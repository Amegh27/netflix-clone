import React, { useEffect, useState } from 'react';
import { useParams,useNavigate } from 'react-router-dom';

import './Details.css';

import Navbar from '../../components/Navbar/Navbar';

import {
  API_KEY,
  imageBaseUrl
} from '../../api/tmdb';


const Details = () => {

  const navigate = useNavigate();

  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const [trailer, setTrailer] = useState(null);

  const [loading, setLoading] = useState(true);

  const [showTrailer, setShowTrailer] = useState(false);


  useEffect(() => {

    const fetchMovie = async () => {

      try {

        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&append_to_response=videos`
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("MOVIE:", data);
        console.log("VIDEOS:", data.videos?.results);

        setMovie(data);


        // Find YouTube trailer
        const trailerVideo = data.videos?.results?.find(
          (video) =>
            video.site === "YouTube" &&
            video.type === "Trailer" &&
            video.official === true
        );


        // If official trailer isn't available,
        // find any YouTube trailer
        const fallbackTrailer =
          trailerVideo ||
          data.videos?.results?.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          );


        setTrailer(fallbackTrailer || null);


      } catch (error) {

        console.error(
          "Error fetching movie:",
          error
        );

      } finally {

        setLoading(false);

      }

    };


    fetchMovie();

  }, [id]);


  if (loading) {

    return (
      <div className="details-loading">
        Loading...
      </div>
    );

  }


  if (!movie) {

    return (
      <div className="details-loading">
        Movie not found
      </div>
    );

  }


  return (

    <div className="details">

      <Navbar />


      {/* BACKDROP */}

      <div className="details-hero">

        <img
          src={`${imageBaseUrl}${movie.backdrop_path}`}
          alt={movie.title}
          className="details-backdrop"
        />


        <div className="details-overlay"></div>


        {/* MOVIE INFORMATION */}

        <div className="details-content">

          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="details-poster"
          />


          <div className="details-info">

            <h1>
              {movie.title}
            </h1>


            <div className="movie-meta">

              <span>
                ⭐ {movie.vote_average?.toFixed(1)}
              </span>

              <span>
                {movie.release_date}
              </span>

              <span>
                {movie.runtime} min
              </span>

            </div>


            <p>
              {movie.overview}
            </p>


            <button
  className="watch-btn"
  onClick={() => navigate(`/watch/${movie.id}`)}
>
  ▶ Watch Trailer
</button>
          </div>

        </div>

      </div>


      {/* TRAILER MODAL */}

      {showTrailer && trailer && (

        <div
          className="trailer-modal"
          onClick={() => setShowTrailer(false)}
        >

          <div
            className="trailer-container"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="close-trailer"
              onClick={() => setShowTrailer(false)}
            >
              ✕
            </button>


            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title={`${movie.title} Trailer`}
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>

          </div>

        </div>

      )}

    </div>

  );

};


export default Details;