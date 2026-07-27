import MovieCard from "./MovieCard";

function MovieList({movies}) {
   if (!movies || movies.length === 0) {
    return <div className='text-center py-12'>
       <h2 className='text-2xl font-semibold text-gray-600 dark:text-gray-300'>No movies found.</h2>
    </div>
    
  }
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:gap-6 gap-4 p-4'>
        {movies.map((movie) =>{
            return <MovieCard key={movie.id} movie={movie} />
        })}
  
    </div>
  )
}

export default MovieList