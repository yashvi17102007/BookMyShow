import React, { useState } from "react";
import "./SingIn.css";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();
  alert(`Email: ${email}\nPassword: ${password}`);
  window.location.href = "/home"; // ✅ directly go to Home.jsx
};

  return (
    <div className="signin-bg">
      <div className="signin-container">
        <h1 className="logo">
          book<span>MY</span>show
        </h1>
        <form onSubmit={handleSubmit} className="signin-form">
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Sign In</button>
        </form>
        <p className="note">Don't have an account? <a href="#">Sign Up</a></p>
      </div>
    </div>
  );
};

export default SignIn;
