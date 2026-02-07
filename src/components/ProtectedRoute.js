import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { message } from "antd";

function ProtectedRoute({ children }) {

  const { isLoggedIn } = useContext(AuthContext);

  if (!isLoggedIn) {
    message.warning("Login is compulsory to see Cart page ⚠️");
    return <Navigate to="/login" />;
  }

  return children;
}

export default ProtectedRoute;
