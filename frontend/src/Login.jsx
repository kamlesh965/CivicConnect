import React, { useState } from "react";
import "./Login.css";

function Login({ onSignup, onLoginSuccess }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  // =========================
  // LOGIN FUNCTION
  // =========================

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost/CivicConnect/backend/login.php",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );


      const result = await response.json();


      if (result.success) {

        alert("Login successful!");

        // User ka email App.jsx ko bhejna
        onLoginSuccess(email);

      } else {

        alert(
          result.message ||
          "Invalid email or password"
        );

      }

    } catch (error) {

      console.error(error);

      alert(
        "Server connection failed!"
      );

    }

  };


  return (

    <div className="login-page">

      <div className="login-container">


        {/* LOGIN HEADER */}

        <div className="login-header">

          <h1>
            Welcome Back
          </h1>

          <p>
            Login to your CivicConnect account
          </p>

        </div>


        {/* LOGIN FORM */}

        <form onSubmit={handleLogin}>


          {/* EMAIL */}

          <div className="form-group">

            <label>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>


          {/* REMEMBER + FORGOT */}

          <div className="login-options">

            <label>

              <input
                type="checkbox"
              />

              Remember me

            </label>


            <button
              type="button"
              className="forgot-password"
            >
              Forgot Password?
            </button>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>

        </form>


        {/* SIGNUP LINK */}

        <div className="signup-link">

          <p>

            Don't have an account?{" "}

            <button
              type="button"
              onClick={onSignup}
            >
              Create Account
            </button>

          </p>

        </div>


      </div>

    </div>

  );

}

export default Login;