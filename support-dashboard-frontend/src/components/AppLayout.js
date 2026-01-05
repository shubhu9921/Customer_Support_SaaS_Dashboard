import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

function Navbar({ userName, onLogout }) {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const location = useLocation();

  // Map routes to page titles
  const routeTitles = {
    "/dashboard": "SaaS Dashboard",
    "/tickets": "Tickets",
    "/create-ticket": "Create Ticket",
    "/settings": "Settings",
  };

  // For dynamic route like /tickets/:id
  let pageTitle = routeTitles[location.pathname] || "";

  // Handle dynamic ticket details route
  if (location.pathname.startsWith("/tickets/")) {
    pageTitle = "Ticket Details";
  }

  return (
    <nav
      className="navbar navbar-expand-lg px-4 shadow-sm"
      style={{
        background: darkMode
          ? "linear-gradient(90deg, #1f1f1f, #2c2c2c)"
          : "linear-gradient(90deg, #0d6efd, #6610f2)",
      }}
    >
      {/* Page title */}
      <span className="navbar-brand mb-0 h3 fw-bold">{pageTitle}</span>

      <div className="ms-auto d-flex align-items-center gap-2">
        {/* Dark/Light Toggle */}
        <button
          className={`btn btn-sm rounded-circle ${
            darkMode ? "btn-light" : "btn-dark"
          } d-flex align-items-center justify-content-center`}
          style={{ width: "38px", height: "38px", transition: "0.3s" }}
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle Dark/Light Mode"
        >
          {darkMode ? "🌞" : "🌙"}
        </button>

        {/* Logout */}
        <button
          className="btn btn-outline-light btn-sm fw-bold"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
