
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";
import StarRating from "./StarRating";

function ShowPage() {
  const { id } = useParams();

  const {
    add,
    remove,
    isInWatchlist
  } = useWatchlist();

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cast, setCast] = useState([]);
  const [castLoading, setCastLoading] = useState(true);

  // Fetch individual show details
  useEffect(() => {
    const controller = new AbortController();

    const fetchShow = async () => {
      try {
        setLoading(true);
        setError("");
        setShow(null);

        const response = await fetch(
          `https://api.tvmaze.com/shows/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Show not found");
        }

        const data = await response.json();
        setShow(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Unable to load show details. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchShow();

    return () => controller.abort();
  }, [id]);

  // Fetch show cast
  useEffect(() => {
    const controller = new AbortController();

    const fetchCast = async () => {
      try {
        setCastLoading(true);
        setCast([]);

        const response = await fetch(
          `https://api.tvmaze.com/shows/${id}/cast`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load cast");
        }

        const data = await response.json();
        setCast(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setCast([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCastLoading(false);
        }
      }
    };

    fetchCast();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="show-page-message">
        Loading show details...
      </div>
    );
  }

  if (error || !show) {
    return (
      <div className="show-page-message">
        <p>{error || "Show not found."}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(show.id);

  const handleWatchlist = () => {
    if (inWatchlist) {
      remove(show.id);
    } else {
      add(show);
    }
  };

  const summary = show.summary
    ? show.summary.replace(/<[^>]+>/g, "").trim()
    : "No description available.";

  return (
    <div className="show-page">
      <Link to="/" className="back-home-btn">
        ← Back to Home
      </Link>

      <div className="show-detail-container">
        <div className="show-detail-poster">
          <img
            src={
              show.image?.original ||
              show.image?.medium ||
              "https://placehold.co/400x600?text=No+Poster"
            }
            alt={show.name}
          />
        </div>

        <div className="show-detail-content">
          <h1>{show.name}</h1>

          <div className="show-detail-info">
            <span>
              ⭐ {show.rating?.average ?? "N/A"}
            </span>

            <span>
              {show.premiered
                ? show.premiered.slice(0, 4)
                : "Year unknown"}
            </span>

            <span>
              {show.status || "Unknown"}
            </span>
          </div>

          <div className="show-detail-genres">
            {show.genres?.length > 0
              ? show.genres.join(" • ")
              : "Genre not available"}
          </div>

          <h3>About This Show</h3>

          <p>{summary}</p>

          <p>
            <strong>Language:</strong>{" "}
            {show.language || "Unknown"}
          </p>

          <p>
            <strong>Network:</strong>{" "}
            {show.network?.name ||
              show.webChannel?.name ||
              "Not available"}
          </p>

          {/* User Star Rating */}
          <StarRating showId={show.id} />

          <button
            className="detail-watchlist-btn"
            onClick={handleWatchlist}
          >
            {inWatchlist
              ? "❤️ Remove from Watchlist"
              : "🤍 Add to Watchlist"}
          </button>
        </div>
      </div>

      {/* Cast Section */}
      <section className="show-cast-section">
        <h2>Cast & Actors</h2>

        {castLoading ? (
          <p>Loading cast...</p>
        ) : cast.length > 0 ? (
          <div className="cast-grid">
            {cast.map((person) => (
              <div
                className="cast-card"
                key={person.person.id}
              >
                <img
                  src={
                    person.person.image?.medium ||
                    "https://placehold.co/150x200?text=No+Image"
                  }
                  alt={person.person.name}
                />

                <h3>{person.person.name}</h3>

                <p>
                  as {person.character.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p>Cast information is not available.</p>
        )}
      </section>
    </div>
  );
}

export default ShowPage;
