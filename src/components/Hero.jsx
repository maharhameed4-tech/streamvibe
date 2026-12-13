function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">
        <p className="tag">#1 FEATURED SHOW</p>

        <h1>Discover Your Next Favorite Story</h1>

        <p>
          Explore amazing movies, exciting series
          and unforgettable entertainment.
        </p>

        <button className="watch-btn">
          ▶ Watch Now
        </button>
      </div>

      <div className="hero-video">
        <video controls autoPlay loop width="100%">
          <source src="/trailer.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>
      </div>

    </section>
  );
}

export default Hero;