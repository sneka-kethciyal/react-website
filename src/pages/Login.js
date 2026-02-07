import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { message } from "antd";

function Login() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (username === "admin" && password === "1234") {
      login();
      message.success("Login Successful ✅");
      navigate("/");
    } else {
      message.error("Invalid Username or Password ❌");
    }
  };



  const pageStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #141e30, #243b55)",
  };

  const cardStyle = {
    width: "350px",
    padding: "30px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  };

  const titleStyle = {
    marginBottom: "20px",
    color: "#243b55",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    backgroundColor: "#1890ff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
    transition: "0.3s",
  };

  const hintStyle = {
    marginTop: "15px",
    fontSize: "13px",
    color: "#666",
  };

  

  return (
    <div style={pageStyle}>

      <div style={cardStyle}>

        <h2 style={titleStyle}>Login 🔐</h2>

        <input
          style={inputStyle}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={buttonStyle}
          onClick={handleLogin}
          onMouseOver={(e) => e.target.style.backgroundColor = "#40a9ff"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#1890ff"}
        >
          Login
        </button>

        <p style={hintStyle}>
          Demo Login → admin / 1234
        </p>

      </div>

    </div>
  );
}

export default Login;
