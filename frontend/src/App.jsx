import { useState } from "react";
import "./App.css";

import ReportIssue from "./pages/ReportIssue";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyMessages from "./pages/MyMessages";

import Login from "./Login";
import Signup from "./Signup";

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import Navbar from "./components/Navbar";


function App() {

  const [page, setPage] =
    useState("home");

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [userEmail, setUserEmail] =
    useState("");

  const [adminLoggedIn, setAdminLoggedIn] =
    useState(false);


  // =========================
  // USER LOGIN SUCCESS
  // =========================

  const handleLoginSuccess = (email) => {

    setIsLoggedIn(true);

    setUserEmail(email);

    setPage("report");

  };


  // =========================
  // ADMIN LOGIN SUCCESS
  // =========================

  const handleAdminLoginSuccess = () => {

    setAdminLoggedIn(true);

    setPage("admin-dashboard");

  };


  // =========================
  // ADMIN LOGOUT
  // =========================

  const handleAdminLogout = () => {

    setAdminLoggedIn(false);

    setPage("admin-login");

  };


  // =========================
  // REPORT ISSUE
  // =========================

  const handleReportIssue = () => {

    if (isLoggedIn) {

      setPage("report");

    } else {

      setPage("login");

    }

  };


  // =========================
  // ADMIN DASHBOARD
  // =========================

  if (page === "admin-dashboard") {

    return (

      <AdminDashboard
        onLogout={handleAdminLogout}
        setPage={setPage}
      />

    );

  }


  // =========================
  // NORMAL USER PAGES
  // =========================

  return (

    <div className="App">


      {/* COMMON NAVBAR */}

      <Navbar
        setPage={setPage}
        isLoggedIn={isLoggedIn}
      />


      {/* =========================
          LOGIN
          ========================= */}

      {page === "login" && (

        <Login
          onLoginSuccess={
            handleLoginSuccess
          }

          onSignup={() =>
            setPage("signup")
          }
        />

      )}


      {/* =========================
          SIGNUP
          ========================= */}

      {page === "signup" && (

        <Signup
          onLogin={() =>
            setPage("login")
          }
        />

      )}


      {/* =========================
          ABOUT
          ========================= */}

      {page === "about" && (

        <About />

      )}


      {/* =========================
          CONTACT
          ========================= */}

      {page === "contact" && (

        <Contact />

      )}


      {/* =========================
          REPORT ISSUE
          ========================= */}

      {page === "report" && (

        <ReportIssue />

      )}


      {/* =========================
          MY MESSAGES
          ========================= */}

      {page === "my-messages" && (

        <MyMessages
          userEmail={userEmail}
        />

      )}


      {/* =========================
          ADMIN LOGIN
          ========================= */}

      {page === "admin-login" && (

        <AdminLogin
          onLoginSuccess={
            handleAdminLoginSuccess
          }
        />

      )}


      {/* =========================
          HOME
          ========================= */}

      {page === "home" && (

        <>


          {/* HERO SECTION */}

          <section className="hero">

            <div className="hero-content">

              <span className="hero-badge">
                Smart Citizen Platform
              </span>


              <h1>

                Report Issues.
                <br />
                Improve Your City.

              </h1>


              <p>

                CivicConnect helps citizens
                report local problems and
                connect with authorities for
                faster solutions.

              </p>


              <div className="hero-buttons">


                <button
                  className="primary-btn"
                  onClick={
                    handleReportIssue
                  }
                >
                  Report Issue
                </button>


                <button
                  className="secondary-btn"
                  onClick={() =>
                    document
                      .getElementById(
                        "how-it-works"
                      )
                      ?.scrollIntoView()
                  }
                >
                  How It Works
                </button>


              </div>

            </div>


            <div className="hero-image">

              <div className="issue-card">

                <h3>
                  Report Problems Easily
                </h3>

                <p>

                  Roads, garbage, water,
                  electricity and other
                  civic issues.

                </p>

              </div>

            </div>

          </section>


          {/* HOW IT WORKS */}

          <section
            id="how-it-works"
            className="how-section"
          >

            <h2>
              How It Works
            </h2>


            <div className="steps">


              <div className="step-card">

                <h3>
                  1. Report Issue
                </h3>

                <p>

                  Citizens can submit
                  problems with details
                  and location.

                </p>

              </div>


              <div className="step-card">

                <h3>
                  2. Authority Reviews
                </h3>

                <p>

                  The concerned department
                  checks and processes
                  the issue.

                </p>

              </div>


              <div className="step-card">

                <h3>
                  3. Problem Solved
                </h3>

                <p>

                  Get updates and solutions
                  for reported problems.

                </p>

              </div>


            </div>

          </section>


          {/* FEATURES */}

          <section className="features">

            <h2>
              Why Choose CivicConnect?
            </h2>


            <div className="feature-container">


              <div className="feature-card">

                <h3>
                  Easy Reporting
                </h3>

                <p>

                  Report civic problems
                  quickly through a simple
                  platform.

                </p>

              </div>


              <div className="feature-card">

                <h3>
                  Faster Response
                </h3>

                <p>

                  Helps authorities identify
                  and solve problems faster.

                </p>

              </div>


              <div className="feature-card">

                <h3>
                  Citizen Friendly
                </h3>

                <p>

                  A transparent connection
                  between citizens and
                  government.

                </p>

              </div>


            </div>

          </section>


          {/* FOOTER */}

          <footer className="footer">

            <h3>
              CivicConnect
            </h3>

            <p>

              Building a better community
              through citizen participation.

            </p>

          </footer>


        </>

      )}

    </div>

  );

}


export default App;