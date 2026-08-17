export const API_KEY = "7137fdbb4f3ef385ba97bc0cc66e7cdf";

const BASE_URL = "https://api.themoviedb.org/3";

// Image URLs
export const imageBaseUrl =
  "https://image.tmdb.org/t/p/original";

export const thumbnailBaseUrl =
  "https://image.tmdb.org/t/p/w500";

// API Requests
export const requests = {

  fetchTrending:
    `${BASE_URL}/trending/all/week?api_key=${API_KEY}`,

  fetchNetflixOriginals:
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_networks=213`,

  fetchTopRated:
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,

  fetchPopular:
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`,

  fetchUpcoming:
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}`,

  fetchNowPlaying:
    `${BASE_URL}/movie/now_playing?api_key=${API_KEY}`,

  fetchActionMovies:
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,

  fetchComedyMovies:
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,

  fetchHorrorMovies:
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27`,

  fetchRomanceMovies:
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749`,

  fetchDocumentaries:
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
};