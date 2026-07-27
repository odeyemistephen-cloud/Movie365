import { useContext } from "react";
import { RiSearchLine } from "@remixicon/react";
import { MovieContext } from "../../context/MovieContext";

function SearchBar() {
  const { query, setQuery, handleSearch } = useContext(MovieContext);

  return (
    <div className="relative">
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        className="w-full rounded-lg border border-gray-300 bg-white py-3 px-4 pr-12 shadow-sm outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
      />

      <button
        onClick={handleSearch}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-red-600"
      >
        <RiSearchLine />
      </button>
    </div>
  );
}

export default SearchBar;



