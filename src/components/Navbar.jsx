import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-sm bg-white/80 dark:bg-gray-900/80 backdrop-blur">
      <h1 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
        Shankar&apos;s Portfolio
      </h1>

      <div className="flex items-center gap-4">
        <Link to="/" className="text-gray-200 hover:text-blue-400">
          Home
        </Link>
        <Link to="/about" className="text-gray-200 hover:text-blue-400">
          About
        </Link>
        <Link to="/projects" className="text-gray-200 hover:text-blue-400">
          Projects
        </Link>
        <Link to="/contact" className="text-gray-200 hover:text-blue-400">
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
