import React, { useState } from "react";
import { Card, Row, Col } from "antd";
import { useNavigate } from "react-router-dom";
import "./RecommendedMovies.css";

function RecommendedMovies({ movies }) {

  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const visibleMovies = showAll ? movies : movies.slice(0, 12);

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

      <Row gutter={[10, 20]}>

        {visibleMovies.map((movie) => (

          <Col key={movie.id} xs={24} sm={12} md={8} lg={4}>

            <Card
              hoverable
              onClick={() => navigate(`/movie/${movie.id}`)}
              cover={
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="movie-img"
                />
              }
            >

              <h2 className="movie-title"><strong>Movie:</strong> {movie.title}</h2>
              <p className="movie-price"><strong>Price:</strong> ₹ {movie.ticketprice}</p>

            </Card>

          </Col>

        ))}

      </Row>

    </div>
  );
}

export default RecommendedMovies;
