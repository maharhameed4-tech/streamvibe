
function Navbar({ watchlistCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo">
        Stream<span>Vibe</span>
      </h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>Movies</li>
        <li>Series</li>
        <li>
          My List ({watchlistCount})
        </li>
      </ul>

      <button className="profile-btn">
        Profile
      </button>
    </nav>
  );
}

export default Navbar;
