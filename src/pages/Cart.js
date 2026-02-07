import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import HeaderBar from "../components/HeaderBar";

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext);

  const [quantities, setQuantities] = useState({});
  const [receipt, setReceipt] = useState(null);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

 
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const qty = {};
    cart.forEach(item => qty[item.id] = 1);
    setQuantities(qty);
  }, [cart]);

  const increment = (id) => {
    setQuantities(prev => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const decrement = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1
    }));
  };

  const bookNow = (item) => {
    setReceipt({
      title: item.title,
      quantity: quantities[item.id],
      total: item.ticketprice * quantities[item.id]
    });
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.ticketprice * (quantities[item.id] || 1),
    0
  );

  
  const isMobile = screenWidth < 768;

  

  const container = {
    padding: isMobile ? "15px" : "30px",
    maxWidth: "1100px",
    margin: "auto"
  };

  const cartItem = {
    display: "grid",
    gridTemplateColumns: isMobile ? "1fr" : "120px 1fr 220px",
    gap: "20px",
    padding: "15px",
    borderRadius: "12px",
    background: "#fff",
    border: "1px solid #ddd",
    marginBottom: "20px",
    textAlign: isMobile ? "center" : "left",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.08)"
  };

  const imageStyle = {
    width: isMobile ? "170px" : "100%",
    margin: isMobile ? "auto" : "0",
    borderRadius: "10px",
    objectFit: "cover"
  };

  const btn = {
    padding: "7px 15px",
    borderRadius: "6px",
    border: "none",
    background: "#00bcd4",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "8px"
  };

  const removeBtn = {
    ...btn,
    background: "red"
  };

  const quantityBox = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "12px",
    marginTop: "10px"
  };

  const totalBox = {
    marginTop: "10px",
    fontWeight: "bold",
    textAlign: "center"
  };

  const grandTotal = {
    marginTop: "20px",
    fontSize: "20px",
    fontWeight: "bold",
    textAlign: isMobile ? "center" : "right"
  };

  const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    zIndex: 999
  };

  const receiptBox = {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
    background: "#fff",
    padding: "25px",
    width: isMobile ? "90%" : "320px",
    borderRadius: "12px",
    boxShadow: "0px 5px 20px rgba(0,0,0,0.3)",
    zIndex: 1000,
    textAlign: "center"
  };

 

  if (cart.length === 0) {
    return (
      <>
        <HeaderBar cartCount={0} />
        <h2 style={{ textAlign: "center", marginTop: "60px" }}>
          Cart is Empty 🛒
        </h2>
      </>
    );
  }

  return (
    <>
      <HeaderBar cartCount={cart.length} />

      <div style={container}>

        <h2>Your Cart 🛒</h2>

        {cart.map(item => (

          <div key={item.id} style={cartItem}>

            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.title}
              style={imageStyle}
            />

            {/* DETAILS */}
            <div>
              <h3>Movie: {item.title}</h3>
              <p>Price: ₹ {item.ticketprice}</p>

              <button
                style={removeBtn}
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>

              <br />

              <button
                style={btn}
                onClick={() => bookNow(item)}
              >
                Book Now
              </button>

            </div>

            {/* QUANTITY */}
            <div>

              <div style={quantityBox}>
                <button style={btn} onClick={() => decrement(item.id)}>-</button>
                <span>{quantities[item.id]}</span>
                <button style={btn} onClick={() => increment(item.id)}>+</button>
              </div>

              <div style={totalBox}>
                Total: ₹ {item.ticketprice * quantities[item.id]}
              </div>

            </div>

          </div>

        ))}

        <div style={grandTotal}>
          Grand Total: ₹ {totalAmount}
        </div>

      </div>

      {/* RECEIPT MODAL */}

      {receipt && (
        <>
          <div style={overlay} onClick={() => setReceipt(null)}></div>

          <div style={receiptBox}>
            <h2>Payment Receipt ✅</h2>
            <p><b>Movie:</b> {receipt.title}</p>
            <p><b>Quantity:</b> {receipt.quantity}</p>
            <p><b>Total:</b> ₹ {receipt.total}</p>

            <button style={btn} onClick={() => setReceipt(null)}>
              Close
            </button>
          </div>
        </>
      )}

    </>
  );
}

export default Cart;
