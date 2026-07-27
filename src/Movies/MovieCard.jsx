import {useState} from "react";
import { RiStarFill } from "@remixicon/react";
import {BASE_IMAGE_URL, POSTER_SIZE, UNAVAILABLE, } from "../Services/config";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const posterPath = movie.poster_path
    ? `${BASE_IMAGE_URL}${POSTER_SIZE}${movie.poster_path}`
    : UNAVAILABLE;

  return (
    <Link to={`/movie/${movie.id}`} className="group relative overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-900">
      {/* Poster */}
      <div className="relative aspect-2/3 overflow-hidden">
        <img
          src={posterPath}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Movie Info */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-1">
            {movie.title}
          </h3>

          <div className="flex items-center rounded-full bg-red-500 px-2 py-1">
            <RiStarFill className="text-yellow-400" />
            <span className="ml-1 text-sm font-medium text-white">
              {movie.vote_average.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;