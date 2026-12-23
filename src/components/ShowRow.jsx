
import ShowCard from "./ShowCard";

function ShowRow({
  title,
  shows,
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
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ShowRow;
