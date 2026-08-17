const WATCHLIST_KEY = "netflix_watchlist";


export function getWatchlist() {

  try {

    const watchlist =
      localStorage.getItem(WATCHLIST_KEY);

    return watchlist
      ? JSON.parse(watchlist)
      : [];

  } catch (error) {

    console.error(
      "Error reading watchlist:",
      error
    );

    return [];

  }

}


export function addToWatchlist(movie) {

  if (!movie) {
    return;
  }

  const watchlist = getWatchlist();


  const alreadyExists = watchlist.some(
    (item) => item.id === movie.id
  );


  if (alreadyExists) {
    return;
  }


  watchlist.push(movie);


  localStorage.setItem(
    WATCHLIST_KEY,
    JSON.stringify(watchlist)
  );

}


export function removeFromWatchlist(movieId) {

  const watchlist = getWatchlist();


  const updatedWatchlist =
    watchlist.filter(
      (movie) => movie.id !== movieId
    );


  localStorage.setItem(
    WATCHLIST_KEY,
    JSON.stringify(updatedWatchlist)
  );

}


export function isInWatchlist(movieId) {

  const watchlist = getWatchlist();


  return watchlist.some(
    (movie) => movie.id === movieId
  );

}