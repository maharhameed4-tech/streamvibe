
import ShowCard from "./ShowCard";

function ShowRow({
  title,
  shows,
  onShowClick,
  watchlist,
  onToggleWatchlist,
  emptyMessage
}) {
  return (
    <section className="show-section">
      <h2>{title}</h2>

      {shows.length === 0 ? (
        <p className="empty-message">
          {emptyMessage || "No shows available in this category."}
        </p>
      ) : (
        <div className="show-row">
          {shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              onShowClick={onShowClick}
              isInWatchlist={watchlist.includes(show.id)}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ShowRow;
