
import { useEffect } from "react";
import { useWatchlist } from "../context/WatchlistContext";

function ShowModal({ show, onClose }) {
  const {
    add,
    remove,
    isInWatchlist
  } = useWatchlist();

  const inWatchlist = show
    ? isInWatchlist(show.id)
    : false;

  const handleWatchlist = () => {
    if (inWatchlist) {
      remove(show.id);
    } else {
      add(show);
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="show-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <img
          className="modal-poster"
          src={show.poster}
          alt={show.title}
        />

        <div className="modal-content">
          <h2>{show.title}</h2>

          <div className="modal-details">
            <span>{show.year}</span>
            <span>⭐ {show.rating}</span>
            <span>{show.genre}</span>
          </div>

          <p>
            {show.description ||
              `${show.title} is an exciting ${show.genre} show released in ${show.year}.`}
          </p>

          <button
            className="modal-watchlist-btn"
            onClick={handleWatchlist}
          >
            {inWatchlist ? "Remove" : "Add to Watchlist"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
