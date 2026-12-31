import { API_KEY, BASE_URL } from "./config";

export const fetchPopularMovies = async (page=1) => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);
    if (!response.ok) {
        throw new Error("Failed to fetch movies");
    }
    return response.json();
};

export const fetchMovieDetail = async (id) => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos,similar`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie details");
  }
  return response.json();
};

export const searchMovie = async (query, page=1) => {
  const trimmedQuery = query.trim();
  const endpoint = trimmedQuery
    ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(trimmedQuery)}&page=${page}`
    : `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }
  return response.json();
};
    
