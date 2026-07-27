import { API_KEY, BASE_URL } from "./config";

export const fetchPopularMovies = async (page=1) => {
    try {
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
        );
        if (!response.ok) {
            throw new Error("Failed to fetch movies");
        }
        const data = await response.json();
        // console.log(data.results);
        return data;
        

    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const fetchMovieDetail = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos,similar`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const searchMovie = async (query, page=1) => {
  try {
    const endpoint = query.trim()
    ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
   : `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error("Failed to fetch movies");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
    
