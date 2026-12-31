import movieIcon from "../../assets/movie-icon.png";
import { RiSunLine, RiMoonLine } from "@remixicon/react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContextValue";
import { useContext } from "react";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <header className="sticky top-0 z-9999 w-full flex items-center justify-between px-4 py-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md">

      <Link
        to="/"
        className="flex items-center space-x-2 text-2xl font-bold sm:text-3xl"
      >
        <img
          src={movieIcon}
          alt="Movie365 Logo"
          className="w-10 h-10"
        />
        <span>MovieTube</span>
      </Link>

      <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
       {theme === "dark" ? <RiSunLine size={22} /> : <RiMoonLine size={22} />}
      </button>

    </header>
  );
}

export default Header;