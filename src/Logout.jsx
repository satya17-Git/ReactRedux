import React from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove JWT token
    localStorage.removeItem("token");

    // Remove user information
    localStorage.removeItem("user");

    // Redirect to login page
    navigate("/", { replace: true });
  };

  return <button onClick={handleLogout}>Logout</button>;
};

export default Logout;
