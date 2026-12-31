import { useCallback, useState } from "react";
import { fetchPopularMovies, searchMovie } from "../Services/api";
import { MovieContext } from "./MovieContextValue";

function MovieProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadPopularMovies = useCallback(async (page = 1) => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchPopularMovies(page);

      setMovies(data.results);
      setCurrentPage(page);
      setTotalPages(Math.min(data.total_pages, 500));
    } catch {
      setError("Unable to load movies. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback(
    async (page = 1) => {
      if (!query.trim()) {
        return loadPopularMovies(page);
      }

      setLoading(true);
      setError("");

      try {
        const data = await searchMovie(query, page);

        setMovies(data.results);
        setCurrentPage(page);
        setTotalPages(Math.min(data.total_pages, 500));
      } catch {
        setError("Unable to search movies. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [query, loadPopularMovies]
  );

  const changePage = useCallback(
    (page) => {
      if (page < 1 || page > totalPages) return;

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      if (query.trim()) {
        handleSearch(page);
      } else {
        loadPopularMovies(page);
      }
    },
    [query, handleSearch, loadPopularMovies, totalPages]
  );

  return (
    <MovieContext.Provider
      value={{
        movies,
        loading,
        query,
        setQuery,
        handleSearch,
        error,
        loadPopularMovies,
        currentPage,
        totalPages,
        changePage,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export default MovieProvider;