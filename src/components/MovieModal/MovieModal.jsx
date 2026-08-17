import "./MovieModal.css";
import { useNavigate } from "react-router-dom";

export default function MovieModal({
  movie,
  trailerUrl,
  onClose
}) {

  const navigate = useNavigate();

  if (!movie) {
    return null;
  }

  const imageUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const title = movie.title || movie.name;

  const year = movie.release_date
    ? movie.release_date.split("-")[0]
    : movie.first_air_date
      ? movie.first_air_date.split("-")[0]
      : "N/A";


  return (

    <div
      className="movie-modal-overlay"
      onClick={onClose}
    >

      <div
        className="movie-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="movie-modal-close"
          onClick={onClose}
        >
          ✕
        </button>


        <div className="movie-modal-banner">

          {trailerUrl ? (

            <iframe
              src={trailerUrl}
              title={`${title} Trailer`}
              className="movie-modal-video"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />

          ) : (

            <img
              src={imageUrl}
              alt={title}
              className="movie-modal-image"
            />

          )}

        </div>


        <div className="movie-modal-content">

          <h1>
            {title}
          </h1>


          <div className="movie-modal-meta">

            <span>
              {year}
            </span>

            <span>
              ⭐ {movie.vote_average?.toFixed(1) || "N/A"}
            </span>

            <span>
              HD
            </span>

          </div>


          <p>
            {movie.overview ||
              "No description available."}
          </p>


          <button
            className="movie-modal-play"
            onClick={() => {
              onClose();
              navigate(`/watch/${movie.id}`);
            }}
          >
            ▶ Play
          </button>

        </div>

      </div>

    </div>

  );
}