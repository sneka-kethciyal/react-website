import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import HeaderBar from "../components/HeaderBar";
import { message } from "antd";
import "./MovieDetails.css";

function MovieDetails() {
  const { id } = useParams();
  const { addToCart, cart } = useContext(CartContext);

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    fetch("https://backend-crud-one.vercel.app/product")
      .then((res) => res.json())
      .then((data) => {
        const selectedMovie = data.find((item) => item.id.toString() === id);
        setMovie(selectedMovie);
        setLoading(false);
      })
      .catch((err) => {
        console.log("API Error:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (!movie) return <h2 style={{ textAlign: "center" }}>Movie Not Found ❌</h2>;

  // Check if movie is in cart
  const isInCart = cart.some((item) => item.id === movie.id);

  // Add to cart handler
  const handleAddToCart = () => {
    const added = addToCart(movie);
    if (added) message.success("Movie Added To Cart ✅");
    else message.warning("Movie already in cart ⚠️");
  };

  const handleBookNow = () => {
    setReceipt({
      title: movie.title,
      price: movie.ticketprice,
    });
  };

  // Overlay & Receipt styles
  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
    zIndex: 1000,
  };

  const receiptStyle = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    width: "320px",
    textAlign: "center",
    zIndex: 1001,
    boxShadow: "0px 10px 25px rgba(0,0,0,0.3)",
  };

  const btnStyle = (active = false) => ({
    marginTop: "15px",
    padding: "8px 18px",
    border: "none",
    background: active ? "#ff9800" : "#00bcd4", 
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  });

  return (
    <>
      <HeaderBar cartCount={cart.length} onSearch={() => {}} />

      {/* Details Container with Background */}
     <div
  className="details-container"
  style={{
    margin: "20px auto",
    position: "relative",
    padding: "30px",
    borderRadius: "12px",
    overflow: "hidden",
  }}
>
 {/* Background Image */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${movie.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(8px) brightness(0.4)",
            zIndex: 0,
          }}
        ></div>

        {/* LEFT SECTION */}
        <div
          style={{
            flex: "0 0 300px",
            height: "420px",
            borderRadius: "12px",
            overflow: "hidden",
            position: "relative",
            zIndex: 1,
          }}
        >
          <img
            src={movie.image}
            alt={movie.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
        </div>

        {/* RIGHT SECTION */}
        <div
          className="right-section"
          style={{ flex: 1, color: "#fff", position: "relative", zIndex: 1 }}
        >
          <h2>
            <strong>Title:</strong> {movie.title}
          </h2>
          <h3>
            <strong>Price:</strong> ₹ {movie.ticketprice}
          </h3>
          <p>
            <strong>Director:</strong> {movie.director || "N/A"}
          </p>
          <p>
            <strong>Release Date:</strong> {movie.releasedate || "N/A"}
          </p>
          <p>
            <strong>Budget:</strong> {movie.budget || "N/A"}
          </p>
          <p className="desc">{movie.description || "No description available."}</p>

          <div
            className="btn-group"
            style={{ marginTop: "20px", display: "flex", gap: "10px" }}
          >
            <button style={btnStyle(isInCart)} onClick={handleAddToCart}>
              {isInCart ? "Added ✅" : "Add To Cart"}
            </button>
            <button style={btnStyle()} onClick={handleBookNow}>
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* PAYMENT RECEIPT POPUP */}
      {receipt && (
        <>
          <div style={overlayStyle} onClick={() => setReceipt(null)}></div>
          <div style={receiptStyle}>
            <h2>Payment Receipt ✅</h2>
            <p>
              <strong>Movie:</strong> {receipt.title}
            </p>
            <p>
              <strong>Quantity:</strong> 1
            </p>
            <p>
              <strong>Total:</strong> ₹ {receipt.price}
            </p>
            <button style={btnStyle()} onClick={() => setReceipt(null)}>
              Close
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default MovieDetails;
