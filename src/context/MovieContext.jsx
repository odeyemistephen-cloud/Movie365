import { createContext, useCallback, useEffect, useState } from "react";
import { fetchPopularMovies, searchMovie } from "../Services/api";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadPopularMovies = useCallback(async (page = 1) => {
    try {
      setLoading(true);

      const data = await fetchPopularMovies(page);

      setMovies(data.results);
      setCurrentPage(page);
      setTotalPages(data.total_pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = useCallback(
    async (page = 1) => {
      if (!query.trim()) {
        return loadPopularMovies(page);
      }

      try {
        setLoading(true);

        const data = await searchMovie(query, page);

        setMovies(data.results);
        setCurrentPage(page);
        setTotalPages(Math.min(data.total_pages, 500));setTotalPages(data.total_pages);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
    [query, loadPopularMovies]
  );

  useEffect(() => {
    handleSearch(1);
  }, [handleSearch]);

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
        loadPopularMovies,
        currentPage,
        totalPages,
        changePage,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};