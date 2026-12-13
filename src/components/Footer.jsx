
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2 className="footer-logo">
            Stream<span>Vibe</span>
          </h2>
          <p>
            Your ultimate destination for movies,
            TV shows and unlimited entertainment.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#movies">Movies</a></li>
            <li><a href="#shows">TV Shows</a></li>
            <li><a href="#trending">Trending</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="mailto:support@streamvibe.com">Contact Us</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 StreamVibe. All Rights Reserved.
        </p>
        <p>Made with ❤️ for entertainment lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;
