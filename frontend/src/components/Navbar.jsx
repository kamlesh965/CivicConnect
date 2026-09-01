import "./Navbar.css";

function Navbar({ setPage, isLoggedIn }) {

  return (

    <nav className="navbar">

      {/* LOGO */}

      <div className="logo">
        CivicConnect
      </div>


      {/* NAV LINKS */}

      <div className="nav-links">

        <button
          onClick={() => setPage("home")}
        >
          Home
        </button>


        <button
          onClick={() => setPage("about")}
        >
          About
        </button>


        <button
          onClick={() => setPage("contact")}
        >
          Contact
        </button>


        {/* MY MESSAGES */}

        {isLoggedIn && (

          <button
            onClick={() =>
              setPage("my-messages")
            }
          >
            My Messages
          </button>

        )}

      </div>


      {/* NAV ACTIONS */}

      <div className="nav-actions">

        {!isLoggedIn && (

          <>

            <button
              className="nav-login-btn"
              onClick={() =>
                setPage("login")
              }
            >
              Login
            </button>


            <button
              className="nav-login-btn"
              onClick={() =>
                setPage("signup")
              }
            >
              Signup
            </button>

          </>

        )}


        <button
          className="nav-login-btn"
          onClick={() =>
            setPage("admin-login")
          }
        >
          Admin Login
        </button>

      </div>

    </nav>

  );

}

export default Navbar;