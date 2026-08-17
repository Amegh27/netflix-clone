import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./WatchPage.css";

import { API_KEY } from "../../api/tmdb";

export default function WatchPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [videoUrl, setVideoUrl] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    async function fetchVideo() {

      try {

        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`
        );

        const trailer =
          response.data.results.find(
            (video) =>
              video.type === "Trailer" &&
              video.site === "YouTube"
          ) ||
          response.data.results.find(
            (video) =>
              video.site === "YouTube"
          );


        if (trailer) {

          setVideoUrl(
            `https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`
          );

        }

      } catch (error) {

        console.error(
          "Error fetching trailer:",
          error
        );

      } finally {

        setLoading(false);

      }

    }


    fetchVideo();

  }, [id]);


  return (

    <div className="watch-page">

      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>


      <div className="video-container">

        {loading ? (

          <div className="spinner"></div>

        ) : videoUrl ? (

          <iframe
            src={videoUrl}
            title="Movie Trailer"
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
          />

        ) : (

          <p className="no-video">
            No trailer available.
          </p>

        )}

      </div>

    </div>

  );

}