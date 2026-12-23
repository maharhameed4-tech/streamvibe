
import { useWatchlist } from "../context/WatchlistContext";

function StarRating({ showId }) {
  const { ratings, rateShow } = useWatchlist();

  const currentRating = ratings[showId] || 0;

  return (
    <div className="star-rating">
      <span className="rating-label">Your Rating:</span>

      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={star <= currentRating ? "star active" : "star"}
            onClick={() => rateShow(showId, star)}
            aria-label={`Rate ${star} out of 5`}
          >
            ★
          </button>
        ))}
      </div>

      <span className="rating-value">
        {currentRating > 0 ? `${currentRating}/5` : "Not rated"}
      </span>
    </div>
  );
}

export default StarRating;
