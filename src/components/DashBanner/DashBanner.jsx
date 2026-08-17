import { useEffect, useState } from "react";
import axios from "axios";
import { requests, imageBaseUrl } from "../../api/tmdb";
import MovieModal from "../MovieModal/MovieModal";
import "./DashBanner.css";
import { useNavigate } from "react-router-dom";

import cover from "../../assets/cover.jpg";

const API_KEY = "9fb0e19f7d59c76cc0fe32c859feb17e";

export default function DashBanner() {

  const [movie, setMovie] = useState(null);

  const [trailerUrl, setTrailerUrl] = useState("");

  const [showVideo, setShowVideo] = useState(false);

  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();


  useEffect(() => {

    let cancelled = false;
    let timeout;

    async function fetchData() {

      try {

        const res = await axios.get(
          requests.fetchTrending
        );

        if (cancelled) return;

        const results = res.data.results || [];

        if (!results.length) {
          return;
        }

        const random =
          results[
            Math.floor(
              Math.random() * results.length
            )
          ];

        setMovie(random);


        const type =
          random.media_type === "tv"
            ? "tv"
            : "movie";


        const videoRes = await axios.get(
          `https://api.themoviedb.org/3/${type}/${random.id}/videos?api_key=${API_KEY}`
        );


        const trailer =
          videoRes.data.results.find(
            (video) =>
              video.site === "YouTube" &&
              (
                video.type === "Trailer" ||
                video.type === "Teaser" ||
                video.type === "Clip"
              )
          );


        if (cancelled) return;


        if (trailer) {

          const url =
            `https://www.youtube.com/embed/${trailer.key}` +
            `?autoplay=1` +
            `&mute=1` +
            `&controls=0` +
            `&playsinline=1` +
            `&rel=0`;


          setTrailerUrl(url);


          timeout = setTimeout(() => {

            if (!cancelled) {
              setShowVideo(true);
            }

          }, 2000);

        }

      } catch (error) {

        console.error(
          "Dashboard banner error:",
          error
        );

      }

    }


    fetchData();


    return () => {

      cancelled = true;

      clearTimeout(timeout);

    };

  }, []);


  const modalTrailerUrl = trailerUrl
    ? trailerUrl.split("?")[0] +
      "?autoplay=1&controls=1&rel=0"
    : "";


  return (

    <div className="dashboard-banner">

      {/* COVER IMAGE */}

      <div
        className={`banner-img ${
          showVideo ? "fade-out" : ""
        }`}
        style={{
          backgroundImage: `url(${cover})`,
        }}
      />


      {/* TRAILER */}

      {trailerUrl && (

        <iframe
          className={`banner-video ${
            showVideo ? "show" : ""
          }`}
          src={trailerUrl}
          title="Netflix Trailer"
          frameBorder="0"
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
        />

      )}


      {/* DARK OVERLAY */}

      <div className="dashboard-overlay" />


      {/* CONTENT */}

      <div className="dashboard-content">

        <p className="tag">
          Netflix
        </p>


        <h1 className="title">

          {movie?.title ||
            movie?.name ||
            "Unlimited Movies & TV Shows"}

        </h1>


        <p className="desc">

          {movie?.overview
            ? movie.overview.slice(0, 150) + "..."
            : "Watch unlimited movies, TV shows and more."}

        </p>


        <div className="buttons">

          <button
            className="play"
            onClick={() => {

              if (movie) {
                navigate(`/watch/${movie.id}`);
              } else {
                navigate("/login");
              }

            }}
          >
            ▶ Play
          </button>


          <button
            className="info"
            onClick={() => {

              if (movie) {
                setShowModal(true);
              }

            }}
          >
            ⓘ More Info
          </button>

        </div>

      </div>


      {/* MOVIE MODAL */}

      {showModal && movie && (

        <MovieModal
          movie={movie}
          trailerUrl={modalTrailerUrl}
          onClose={() => setShowModal(false)}
        />

      )}

    </div>

  );

}