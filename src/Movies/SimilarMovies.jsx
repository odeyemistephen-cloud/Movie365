import MovieCard from './MovieCard'

function SimilarMovies({ movies }) {
  if (!movies || movies.length === 0) {
    return <div className='text-center py-12'>
      <h2 className='text-2xl font-semibold text-gray-600 dark:text-gray-300'>No movies found</h2>
    </div>
  } 
  return (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-16">
    {movies.map((movie) => (
      <MovieCard
        key={movie.id}
        movie={movie}
      />
    ))}
  </div>
);
  
}

export default SimilarMovies