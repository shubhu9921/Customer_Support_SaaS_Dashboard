import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar({ userName, onLogout }) {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <nav
      className={`navbar navbar-expand-lg px-4 shadow-sm ${
        darkMode ? "navbar-dark" : "navbar-light"
      }`}
      style={{
        background: darkMode
          ? "linear-gradient(90deg, #1f1f1f, #2c2c2c)"
          : "linear-gradient(90deg, #0d6efd, #6610f2)",
      }}
    >
      <span className="navbar-brand mb-0 h3 fw-bold">
        {userName || "Saas_Dashboard"}
      </span>

      <div className="ms-auto d-flex align-items-center gap-2">
        {/* Dark/Light Toggle */}
        <button
          className={`btn btn-sm rounded-circle ${
            darkMode ? "btn-light" : "btn-dark"
          } d-flex align-items-center justify-content-center`}
          style={{ width: "38px", height: "38px" }}
          onClick={() => setDarkMode((prev) => !prev)}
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
