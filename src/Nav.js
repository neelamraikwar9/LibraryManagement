import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav>
      <div className="logo">App</div>
      <div className="links">
        <Link to="/" className="nav-link">
          AddBooks
        </Link>
        <Link to="/library" className="nav-link">
          AllBooks
        </Link>
      </div>
    </nav>
  );
}
