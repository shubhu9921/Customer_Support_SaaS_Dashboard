import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Sidebar() {
  const { darkMode } = useContext(ThemeContext);

  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "fw-bold text-primary" : ""} ${
      darkMode ? "text-light" : "text-dark"
    }`;

  return (
    <div
      className={`vh-100 p-3 ${darkMode ? "bg-dark text-light" : "bg-light text-dark"}`}
      style={{ width: "220px" }}
    >
      <h4 className="fw-bold mb-4">Support Dashboard</h4>

      <ul className="nav flex-column gap-2">
        <li className="nav-item">
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/tickets" className={linkClass}>
            Tickets
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/create-ticket" className={linkClass}>
            Create Ticket
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
