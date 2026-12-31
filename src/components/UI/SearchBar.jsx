import { useContext } from "react";
import { RiSearchLine } from "@remixicon/react";
import { MovieContext } from "../../context/MovieContextValue";

function SearchBar() {
  const { query, setQuery, handleSearch } = useContext(MovieContext);

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(event) => {
        event.preventDefault();
        handleSearch(1);
      }}
    >
      <input
        type="text"
        aria-label="Search movies"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white py-3 px-4 pr-12 shadow-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
      />

      <button
        type="submit"
        aria-label="Search"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600"
      >
        <RiSearchLine />
      </button>
    </form>
  );
}

export default SearchBar;



