import React, { useState } from "react";
import "./Signup.css";

function Signup({ onLogin }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


const handleSignup = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long!");
    return;
  }

  try {
    const response = await fetch(
      "http://localhost/CivicConnect/backend/register.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      }
    );

    const result = await response.json();

    if (result.success) {
      alert("Account created successfully!");
      onLogin();
    } else {
      alert(result.message);
    }

  } catch (error) {
    console.error(error);
    alert("Server connection failed!");
  }
};


  return (
    <div className="signup-page">

      <div className="signup-container">


        {/* Signup Header */}

        <div className="signup-header">

          <h1>
            Create Account
          </h1>

          <p>
            Join CivicConnect and help improve your community
          </p>

        </div>



        {/* Signup Form */}

        <form onSubmit={handleSignup}>


          {/* Name */}

          <div className="form-group">

            <label>
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

          </div>



          {/* Email */}

          <div className="form-group">

            <label>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>



          {/* Password */}

          <div className="form-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>



          {/* Confirm Password */}

          <div className="form-group">

            <label>
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

          </div>



          {/* Signup Button */}

          <button
            type="submit"
            className="signup-button"
          >
            Create Account
          </button>


        </form>



        {/* Login Link */}

        <div className="login-link">

          <p>

            Already have an account?{" "}

            <button
              type="button"
              onClick={onLogin}
            >
              Login
            </button>

          </p>

        </div>


      </div>

    </div>
  );
}

export default Signup;