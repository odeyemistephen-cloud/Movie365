import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  BASE_IMAGE_URL,
  POSTER_SIZE,
  UNAVAILABLE,
  BACKDROP_SIZE,
} from "../Services/config";
import { fetchMovieDetail } from "../Services/api";
import MovieTrailer from "../components/MovieTrailer";
import SimilarMovies from "../Movies/SimilarMovies";


function MovieDetails() {
  const [movie, setMovie] = useState({});
  const { id } = useParams();

  useEffect(() => {
  const getMovieDetail = async () => {
    try {
      const data = await fetchMovieDetail(id);
      setMovie(data);
    } catch (error) {
      console.error(error);
    }
  };

  getMovieDetail();
}, [id]);

  const backdropUrl = movie.backdrop_path
    ? `${BASE_IMAGE_URL}${BACKDROP_SIZE}/${movie.backdrop_path}`
    : UNAVAILABLE;

  const posterUrl = movie.poster_path
    ? `${BASE_IMAGE_URL}${POSTER_SIZE}/${movie.poster_path}`
    : UNAVAILABLE;

  const trailer =
    movie.videos?.results?.find(
      (video) =>
        video.type === "Trailer" &&
        video.site === "YouTube"
    ) || movie.videos?.results?.[0];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">

      {/* Backdrop */}
      {movie.backdrop_path && (
        <div className="relative h-[40vh] md:h-[50vh] lg:h-[60vh] overflow-hidden z-0">

          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(${backdropUrl})`,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 py-8 relative z-10 -mt-20">

        <div className="flex flex-col md:flex-row gap-8">

          {/* Poster */}
          <div className="w-full md:w-1/3 lg:w-1/4">
            <img
              src={posterUrl}
              alt={movie.title}
              className="w-full rounded-xl shadow-xl"
            />
          </div>

          {/* Details */}
          <div className="flex-1">

            <h1 className="text-4xl font-bold text-white md:text-gray-900 dark:text-white">
              {movie.title}

              {movie.release_date && (
                <span className="ml-2 text-2xl font-normal">
                  ({new Date(movie.release_date).getFullYear()})
                </span>
              )}
            </h1>

            <div className="mt-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Overview
              </h2>

              <p className="mt-3 leading-7 text-gray-700 dark:text-gray-300">
                {movie.overview}
              </p>
            </div>

          </div>
        </div>

        {/* Trailer */}
        {trailer && (
          <section className="mt-14">

            <h2 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
              Trailer
            </h2>

            <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl bg-black">
              <MovieTrailer id={trailer.key} />
            </div>

          </section>
        )}

        {/* Similar Movies */}
        {movie.similar?.results?.length > 0 && (
          <section className="mt-14">

            <h2 className="mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
              Similar Movies
            </h2>

            <SimilarMovies movies={movie.similar.results.slice(0, 6)} />

          </section>
        )}

      </div>
    </div>
  );
}

export default MovieDetails;




