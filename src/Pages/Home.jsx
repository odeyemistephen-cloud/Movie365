import { useContext, useEffect } from "react";
import MovieList from "../Movies/MovieList";
import { MovieContext } from "../context/MovieContext";
import SearchBar from "../components/UI/SearchBar";
import FAQ from "../components/UI/FAQ";
import Pagination from "../components/UI/Pagination";
import Loading from "../components/UI/Loading";

function Home() {
  const {
    movies,
    loading,
    loadPopularMovies,
    currentPage,
    totalPages,
    changePage,
  } = useContext(MovieContext);

  useEffect(() => {
    loadPopularMovies(1);
  }, [loadPopularMovies]);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="container mx-auto px-4 py-8 scroll-smooth">
      <div className="max-w-lg mx-auto mb-8">
        <SearchBar />
      </div>

      <MovieList movies={movies} />

      <FAQ />

      {totalPages > 1 && (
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