import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // console.log("Email:", email);
    // console.log("Password:", password);

    // alert("Login button clicked!");
    // navigate("/Product");

    try {
      const response = await fetch("http://localhost:5109/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message || "Invalid email or password");
        return;
      } else {
        // Save JWT token
        localStorage.setItem("token", data.token);

        // Save user email
        localStorage.setItem("user", data.email);

        toast.success("Login successful!");

        // Navigate to Product page
        navigate("/Product");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Unable to connect to C# API");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p>Forgot Password?</p>
      </form>
    </div>
  );
}

export default Login;
