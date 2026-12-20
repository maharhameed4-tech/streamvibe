
import { useState } from "react";

function Navbar({ watchlistCount, onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  return (
    <nav className="navbar">
      <h2 className="logo">
        Stream<span>Vibe</span>
      </h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>Movies</li>
        <li>Series</li>
        <li>My List ({watchlistCount})</li>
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
