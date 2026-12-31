import { useContext, useEffect } from "react";
import MovieList from "../Movies/MovieList";
import { MovieContext } from "../context/MovieContextValue";
import SearchBar from "../components/UI/SearchBar";
import FAQ from "../components/UI/FAQ";
import Pagination from "../components/UI/Pagination";
import Loading from "../components/UI/Loading";

function Home() {
  const {
    movies,
    loading,
    error,
    loadPopularMovies,
    currentPage,
    totalPages,
    changePage,
  } = useContext(MovieContext);

  useEffect(() => {
    loadPopularMovies(1);
  }, [loadPopularMovies]);

  return (
    <div className="container mx-auto px-4 py-8 scroll-smooth">
      <div className="max-w-lg mx-auto mb-8">
        <SearchBar />
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <p role="alert" className="py-12 text-center text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : (
        <MovieList movies={movies} />
      )}

      <FAQ />

      {!loading && !error && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          changePage={changePage}
        />
      )}
    </div>
  );
}

export default Home;