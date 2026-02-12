import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RecommendedMovies.css";

function RecommendedMovies({ movies }) {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const visibleMovies = showAll ? movies : movies.slice(0, 10);

  return (
    <div className="recommended-container">

      <div className="recommended-header">
        <h2>Recommended Movies 🎬</h2>

        <span
          className="see-more-link"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "See More →"}
        </span>
      </div>

      <div className="movies-grid">
        {visibleMovies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <img
              src={movie.image}
              alt={movie.title}
              className="movie-img"
            />

            <div className="movie-overlay">
              <h3>{movie.title}</h3>
              <p>₹ {movie.ticketprice}</p>
              <button className="watch-btn">Book Now</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default RecommendedMovies;
