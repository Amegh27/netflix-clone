import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";

import {
  getWatchlist,
  removeFromWatchlist
} from "../../utils/watchlist";

import {
  thumbnailBaseUrl
} from "../../api/tmdb";

import "./Watchlist.css";


const Watchlist = () => {

  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);


  useEffect(() => {

    setMovies(
      getWatchlist()
    );

  }, []);


  const handleRemove = (movieId) => {

    removeFromWatchlist(
      movieId
    );

    setMovies(
      getWatchlist()
    );

  };


  return (

    <div className="watchlist-page">

      <Navbar />


      <div className="watchlist-container">

        <h1>
          My List
        </h1>


        {movies.length === 0 ? (

          <div className="empty-watchlist">

            <h2>
              Your list is empty
            </h2>

            <p>
              Movies and shows you add to
              My List will appear here.
            </p>

            <button
              onClick={() =>
                navigate("/home")
              }
            >
              Browse Movies
            </button>

          </div>

        ) : (

          <div className="watchlist-grid">

            {movies.map((movie) => {

              const title =
                movie.title ||
                movie.name;

              const image =
                movie.poster_path ||
                movie.backdrop_path;


              return (

                <div
                  className="watchlist-card"
                  key={movie.id}
                >

                  <img
                    src={`${thumbnailBaseUrl}${image}`}
                    alt={title}
                    onClick={() =>
                      navigate(
                        `/watch/${movie.id}`
                      )
                    }
                  />


                  <div className="watchlist-info">

                    <h3>
                      {title}
                    </h3>


                    <button
                      onClick={() =>
                        navigate(
                          `/watch/${movie.id}`
                        )
                      }
                    >
                      ▶ Play
                    </button>


                    <button
                      className="remove-btn"
                      onClick={() =>
                        handleRemove(
                          movie.id
                        )
                      }
                    >
                      ✓ My List
                    </button>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </div>

  );

};


export default Watchlist;