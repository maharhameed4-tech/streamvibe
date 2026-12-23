
import { Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function WatchlistPage() {
  const { watchlist, remove } = useWatchlist();

  return (
    <div className="watchlist-page">
      <h1>My Watchlist</h1>

      <Link to="/">← Back to Home</Link>

      {watchlist.length === 0 ? (
        <p>Your watchlist is empty. Add some shows!</p>
      ) : (
        <div className="show-grid">
          {watchlist.map((show) => {
            const title = show.title || show.name;

            const poster =
              show.poster ||
              show.image?.medium ||
              show.image?.original ||
              "https://placehold.co/300x450?text=No+Poster";

            return (
              <div className="show-card" key={show.id}>
                <Link to={`/show/${show.id}`}>
                  <img src={poster} alt={title} />
                  <div className="card-info">
                    <h3>{title}</h3>
                  </div>
                </Link>

                <button
                  className="card-watchlist-btn"
                  onClick={() => remove(show.id)}
                >
                  Remove from Watchlist
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default WatchlistPage;
