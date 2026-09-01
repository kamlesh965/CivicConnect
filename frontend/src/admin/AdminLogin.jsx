import React, { useState } from "react";
import "./AdminLogin.css";

function AdminLogin({ onLoginSuccess }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      alert("Admin Login Successful");

      onLoginSuccess();

    } else {

      alert("Invalid Username or Password");

    }
  };

  return (

    <div className="admin-login-page">

      <div className="admin-login-container">

        <h1>
          Admin Login
        </h1>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Admin Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>

  );
}

export default AdminLogin;