import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">Shankar Panjiyar</div>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
