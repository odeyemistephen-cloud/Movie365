import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="container mx-auto px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-bold text-gray-900 dark:text-white">
        Page not found
      </h1>
      <p className="mt-4 text-gray-600 dark:text-gray-300">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
      >
        Back to movies
      </Link>
    </main>
  );
}

export default NotFound