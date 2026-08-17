import { useEffect, useState, useRef, useMemo } from "react";
import axios from "axios";
import ReactDOM from "react-dom";
import "./DashRow.css";

import { imageBaseUrl } from "../../api/tmdb";
import MovieModal from "../MovieModal/MovieModal";
import { useNavigate } from "react-router-dom";

import {
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
} from "../../utils/watchlist";

const API_KEY = "9fb0e19f7d59c76cc0fe32c859feb17e";

export default function DashRow({
  title,
  fetchUrl,
  isLarge
}) {

  const [movies, setMovies] = useState([]);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  // rest of your demo DashRow code...
}