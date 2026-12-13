
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import { shows } from "./data/shows";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  // Get available genres from shows data
  const genres = ["All", ...new Set(shows.map((show) => show.genre))];

  // Filter shows by selected genre
  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) => show.genre === selectedGenre);

  // Get watchlist shows
  const watchlistShows = shows.filter((show) =>
    watchlist.includes(show.id)
  );

  // Add or remove shows from watchlist
  const toggleWatchlist = (showId) => {
    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    );
  };

  return (
    <div className="app">
      <Navbar watchlistCount={watchlist.length} />

      <Hero />

      <main>
        {/* My Watchlist */}
        <ShowRow
          title="❤️ My Watchlist"
          shows={watchlistShows}
          onShowClick={setSelectedShow}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
          emptyMessage="Your watchlist is empty. Add your favorite shows!"
        />

        {/* Genre Filter */}
        <section className="genre-section">
          <h2>Explore Shows</h2>

          <div className="genre-buttons">
            {genres.map((genre) => (
              <button
                key={genre}
                className={`genre-btn ${
                  selectedGenre === genre ? "active" : ""
                }`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </section>

        {/* Filtered Shows */}
        <ShowRow
          title={`${selectedGenre} Shows`}
          shows={filteredShows}
          onShowClick={setSelectedShow}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />
      </main>

      {/* Show Details Modal */}
      {selectedShow && (
        <ShowModal
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          isInWatchlist={watchlist.includes(selectedShow.id)}
          onToggleWatchlist={toggleWatchlist}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
