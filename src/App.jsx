
import { useEffect, useState } from "react";

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowPage from "./components/ShowPage";
import Footer from "./components/Footer";

import "./App.css";

const formatShow = (item) => ({
  id: item.id,
  title: item.name,
  poster: item.image?.medium || "",
  rating: item.rating?.average ?? "N/A",
  genres: item.genres || [],
  genre: item.genres?.join(", ") || "Unknown",
  year: item.premiered
    ? item.premiered.slice(0, 4)
    : "N/A",
  description: item.summary
    ? item.summary.replace(/<[^>]+>/g, "").trim()
    : "No description available."
});

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedGenre, setSelectedGenre] = useState("All");
  const [watchlist, setWatchlist] = useState([]);

  // Fetch all shows
  useEffect(() => {
    const controller = new AbortController();

    const fetchShows = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://api.tvmaze.com/shows",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch shows");
        }

        const data = await response.json();
        setShows(data.map(formatShow));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load shows. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchShows();

    return () => controller.abort();
  }, []);

  // Search shows
  const handleSearch = async (term) => {
    try {
      setSearchLoading(true);
      setSearchError("");
      setHasSearched(true);
      setSearchResults([]);

      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(term)}`
      );

      if (!response.ok) {
        throw new Error("Search failed");
      }

      const data = await response.json();

      setSearchResults(
        data.map((item) => formatShow(item.show))
      );
    } catch {
      setSearchError("Unable to search shows. Please try again.");
    } finally {
      setSearchLoading(false);
    }
  };

  // Genres
  const genres = [
    "All",
    ...new Set(shows.flatMap((show) => show.genres))
  ];

  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) =>
          show.genres.includes(selectedGenre)
        );

  // Watchlist
  const watchlistShows = shows.filter((show) =>
    watchlist.includes(show.id)
  );

  const toggleWatchlist = (showId) => {
    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    );
  };

  return (
    <div className="app">
      <Navbar
        watchlistCount={watchlist.length}
        onSearch={handleSearch}
      />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />

              <main>
                {loading && (
                  <p className="loading-message">
                    Loading shows... Please wait.
                  </p>
                )}

                {error && (
                  <div className="error-message">
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>
                      Try Again
                    </button>
                  </div>
                )}

                {!loading && !error && (
                  <>
                    {/* Search Results */}
                    {hasSearched && (
                      <section className="search-results-section">
                        {searchLoading && (
                          <p className="loading-message">
                            Searching shows...
                          </p>
                        )}

                        {searchError && (
                          <p className="error-message">
                            {searchError}
                          </p>
                        )}

                        {!searchLoading && !searchError && (
                          <ShowRow
                            title="Search Results"
                            shows={searchResults}
                            onShowClick={() => {}}
                            watchlist={watchlist}
                            onToggleWatchlist={toggleWatchlist}
                            emptyMessage="No shows found. Try another title!"
                          />
                        )}
                      </section>
                    )}

                    {/* My Watchlist */}
                    <ShowRow
                      title="❤️ My Watchlist"
                      shows={watchlistShows}
                      onShowClick={() => {}}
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

                    {/* All Shows */}
                    <ShowRow
                      title={`${selectedGenre} Shows`}
                      shows={filteredShows}
                      onShowClick={() => {}}
                      watchlist={watchlist}
                      onToggleWatchlist={toggleWatchlist}
                    />
                  </>
                )}
              </main>
            </>
          }
        />

        {/* Individual Show Page */}
        <Route
          path="/show/:id"
          element={
            <ShowPage
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          }
        />

        {/* Invalid URL */}
        <Route
          path="*"
          element={
            <div className="show-page-message">
              <h2>Page Not Found</h2>
              <a href="/">Back to Home</a>
            </div>
          }
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
