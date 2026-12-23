
import { useState } from "react";
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function Navbar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const { watchlist } = useWatchlist();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Stream<span>Vibe</span>
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>Movies</li>
        <li>Series</li>

        <li>
          <Link to="/watchlist">
            My List ({watchlist.length})
          </Link>
        </li>
      </ul>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search TV shows..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <button type="submit">
          Search
        </button>
      </form>

      <button className="profile-btn">
        Profile
      </button>
    </nav>
  );
}

export default Navbar;
