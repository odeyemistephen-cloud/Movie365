

function MovieTrailer({ id }) {
  if (!id) return null;

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
    <iframe
    className="absolute inset-0 w-full h-full"
    src={`https://www.youtube.com/embed/${id}`}
    title="Movie Trailer"
    allowFullScreen/>
    </div>
  );
}

export default MovieTrailer;