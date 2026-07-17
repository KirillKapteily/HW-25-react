const API_KEY = "fcb50d856ace77dcf5f37388f26b3ab3";
const BASE_URL = "https://api.themoviedb.org/3";

export const getTrendingMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/trending/all/day?api_key=${API_KEY}`,
  );
  const data = await response.json();
  console.log("Trends:", data);

  return data.results;
};

export const getSearchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
  );
  const data = await response.json();
  console.log("Search:", data);
  return data.results;
};

export const getDetailsMovies = async (id) => {
  const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  const data = await response.json();
  console.log("Details:", data);
  return data.results;
};
export const getCreditsMovies = async (id) => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`,
  );
  const data = await response.json();
  console.log("Credits:", data);
  return data.cast;
};
export const getReviewsMovies = async (id) => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/reviews?api_key=${API_KEY}`,
  );
  const data = await response.json();
  console.log("Revs:", data);
  return data.results;
};

export const getMovieId = async (id) => {
  const response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`);
  const data = await response.json();
  console.log("Details:", data);
  return data;
};
