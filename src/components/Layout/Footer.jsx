import { Link } from "react-router-dom";
import { RiMovie2Line, RiGithubFill, RiLinkedinFill, RiTwitterXFill } from "@remixicon/react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Logo */}
          <div>
            <Link
              to="/"
              className="flex items-center gap-2 text-2xl font-bold text-white"
            >
              <RiMovie2Line className="text-red-500" size={30} />
              Movie365
            </Link>

            <p className="mt-4 text-sm text-gray-400 leading-6">
              Discover the latest, trending, and top-rated movies. Search your
              favorite films and explore detailed movie information.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-red-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Popular Movies
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-red-500 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="hover:text-red-500 transition"
                aria-label="GitHub"
              >
                <RiGithubFill size={28} />
              </a>

              <a
                href="#"
                className="hover:text-red-500 transition"
                aria-label="LinkedIn"
              >
                <RiLinkedinFill size={28} />
              </a>

              <a
                href="#"
                className="hover:text-red-500 transition"
                aria-label="Twitter X"
              >
                <RiTwitterXFill size={28} />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        <div className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Movie365. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;