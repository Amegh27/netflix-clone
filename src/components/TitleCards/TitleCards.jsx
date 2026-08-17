import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import { useNavigate } from "react-router-dom";

import {
  thumbnailBaseUrl,
  API_KEY
} from "../../api/tmdb";

import {
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist
} from "../../utils/watchlist";


const TitleCards = ({ title, fetchUrl }) => {

  const [movies, setMovies] = useState([]);
  const [hoveredMovie, setHoveredMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);

  // Used to refresh the + / ✓ button
  const [watchlistRefresh, setWatchlistRefresh] = useState(false);

  const hoverTimer = useRef(null);
  const scrollRef = useRef(null);

  const navigate = useNavigate();


  // =========================================
  // FETCH MOVIES
  // =========================================

  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const response = await fetch(fetchUrl);

        if (!response.ok) {

          throw new Error(
            `HTTP Error: ${response.status}`
          );

        }

        const data = await response.json();

        setMovies(data.results || []);

      } catch (error) {

        console.error(
          `Error fetching ${title}:`,
          error
        );

      }

    };

    fetchMovies();

  }, [fetchUrl, title]);


  // =========================================
  // HOVER
  // =========================================

  const handleMouseEnter = (movie) => {

    hoverTimer.current = setTimeout(async () => {

      setHoveredMovie(movie);

      try {

        const mediaType =
          movie.media_type ||
          (movie.first_air_date
            ? "tv"
            : "movie");

        const response = await fetch(
          `https://api.themoviedb.org/3/${mediaType}/${movie.id}/videos?api_key=${API_KEY}`
        );

        if (!response.ok) {

          throw new Error(
            `Trailer request failed: ${response.status}`
          );

        }

        const data = await response.json();

        const trailerVideo =
          data.results?.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer" &&
              video.official === true
          ) ||
          data.results?.find(
            (video) =>
              video.site === "YouTube" &&
              video.type === "Trailer"
          ) ||
          data.results?.find(
            (video) =>
              video.site === "YouTube"
          );

        if (trailerVideo) {

          setTrailer(
            trailerVideo.key
          );

        }

      } catch (error) {

        console.error(
          "Error fetching trailer:",
          error
        );

      }

    }, 500);

  };


  // =========================================
  // MOUSE LEAVE
  // =========================================

  const handleMouseLeave = () => {

    clearTimeout(
      hoverTimer.current
    );

    setHoveredMovie(null);
    setTrailer(null);

  };


  // =========================================
  // ADD / REMOVE MY LIST
  // =========================================

  const handleWatchlist = (
    event,
    movie
  ) => {

    event.stopPropagation();


    const alreadyInList =
      isInWatchlist(movie.id);


    if (alreadyInList) {

      removeFromWatchlist(
        movie.id
      );

    } else {

      addToWatchlist(
        movie
      );

    }


    // Force button update
    setWatchlistRefresh(
      (previous) =>
        !previous
    );

  };


  // =========================================
  // SCROLL
  // =========================================

  const scrollLeft = () => {

    if (scrollRef.current) {

      scrollRef.current.scrollBy({
        left: -700,
        behavior: "smooth"
      });

    }

  };


  const scrollRight = () => {

    if (scrollRef.current) {

      scrollRef.current.scrollBy({
        left: 700,
        behavior: "smooth"
      });

    }

  };


  // =========================================
  // JSX
  // =========================================

  return (

    <div className="title-cards">

      <h2>
        {title}
      </h2>


      <div className="card-scroll-wrapper">


        {/* LEFT */}

        <button
          className="scroll-btn scroll-left-btn"
          onClick={scrollLeft}
          aria-label="Scroll left"
        >
          ❮
        </button>


        {/* MOVIES */}

        <div
          className="card-scroll"
          ref={scrollRef}
        >

          <div className="card-list">


            {movies.map((movie) => {

              const movieTitle =
                movie.title ||
                movie.name;


              const imagePath =
                movie.poster_path ||
                movie.backdrop_path;


              if (!imagePath) {

                return null;

              }


              const isHovered =
                hoveredMovie?.id === movie.id;


              // Check My List status
              const saved =
                isInWatchlist(
                  movie.id
                );


              return (

                <div
                  className={`card-wrapper ${
                    isHovered
                      ? "active-card"
                      : ""
                  }`}
                  key={movie.id}
                >


                  <div
                    className={`card ${
                      isHovered
                        ? "expanded-card"
                        : ""
                    }`}

                    onMouseEnter={() =>
                      handleMouseEnter(
                        movie
                      )
                    }

                    onMouseLeave={
                      handleMouseLeave
                    }
                  >


                    {/* MEDIA */}

                    <div className="card-media">

                      {isHovered &&
                      trailer ? (

                        <iframe
                          src={`https://www.youtube.com/embed/${trailer}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailer}`}
                          title={`${movieTitle} trailer`}
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                        />

                      ) : (

                        <img
                          src={`${thumbnailBaseUrl}${imagePath}`}
                          alt={movieTitle}
                        />

                      )}

                    </div>


                    {/* HOVER DETAILS */}

                    {isHovered && (

                      <div className="card-details">


                        <h3>
                          {movieTitle}
                        </h3>


                        <div className="card-actions">


                          {/* PLAY */}

                          <button
                            className="round-btn play-btn"
                            onClick={(event) => {

                              event.stopPropagation();

                              navigate(
                                `/watch/${movie.id}`
                              );

                            }}
                          >
                            ▶
                          </button>


                          {/* MY LIST */}

                          <button
                            className="round-btn"
                            title={
                              saved
                                ? "Remove from My List"
                                : "Add to My List"
                            }
                            onClick={(event) =>
                              handleWatchlist(
                                event,
                                movie
                              )
                            }
                          >

                            {saved
                              ? "✓"
                              : "+"}

                          </button>


                          {/* LIKE */}

                          <button
                            className="round-btn"
                            onClick={(event) =>
                              event.stopPropagation()
                            }
                          >
                            👍
                          </button>


                          {/* MORE INFO */}

                          <button
                            className="round-btn more-btn"
                            onClick={(event) => {

                              event.stopPropagation();

                              navigate(
                                `/movie/${movie.id}`
                              );

                            }}
                          >
                            ↓
                          </button>


                        </div>


                        {/* META */}

                        <div className="card-meta">

                          <span className="age">
                            U/A 16+
                          </span>

                          <span className="hd">
                            HD
                          </span>

                        </div>


                        <p className="genres">

                          {movie.media_type === "tv"
                            ? "Series"
                            : "Movie"}

                        </p>


                      </div>

                    )}

                  </div>

                </div>

              );

            })}


          </div>

        </div>


        {/* RIGHT */}

        <button
          className="scroll-btn scroll-right-btn"
          onClick={scrollRight}
          aria-label="Scroll right"
        >
          ❯
        </button>


      </div>

    </div>

  );

};


export default TitleCards;