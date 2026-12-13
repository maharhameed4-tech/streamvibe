
function ShowCard({
  show,
  onShowClick,
  isInWatchlist,
  onToggleWatchlist
}) {
  return (
    <div
      className="show-card"
      onClick={() => onShowClick(show)}
    >
      <img src={show.poster} alt={show.title} />

      <div className="card-info">
        <h3>{show.title}</h3>

        <div className="card-details">
          <span>{show.year}</span>
          <span>⭐ {show.rating}</span>
        </div>

        <p className="card-genre">{show.genre}</p>

        <button
          className="card-watchlist-btn"
          onClick={(event) => {
            event.stopPropagation();
            onToggleWatchlist(show.id);
          }}
        >
          {isInWatchlist ? "Remove" : "Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default ShowCard;
