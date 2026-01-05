import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { ThemeContext } from "../context/ThemeContext";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { darkMode } = useContext(ThemeContext);

  const handleLogin = async () => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      alert("Please enter email and password");
      return;
    }

    try {
      const response = await api.post("/api/auth/login", {
        email: trimmedEmail,
        password: trimmedPassword,
      });

      // ✅ Set user in state & localStorage
      setUser(response.data);
      navigate("/dashboard");
    } catch (err) {
      const status = err.response?.status;
      if (status === 400) {
        alert("Email and password are required");
      } else if (status === 401) {
        alert("Invalid email or password");
      } else if (status === 403) {
        alert("Access forbidden. Check server CORS/security config");
      } else {
        alert("Login failed: " + (err.response?.data || err.message));
      }
      console.error("Login error:", err.response || err.message);
    }
  };

  return (
    <div className={darkMode ? "bg-dark text-light vh-100" : "bg-light text-dark vh-100"}>
      <Navbar userName={""} onLogout={() => setUser(null)} />

      <div className="d-flex justify-content-center align-items-center" style={{ height: "90vh" }}>
        <div
          className={`card shadow-lg p-4 ${darkMode ? "bg-secondary text-light" : "bg-white text-dark"}`}
          style={{ width: "360px", borderRadius: "15px", transition: "0.3s" }}
        >
          <h3 className="mb-4 text-center fw-bold">Welcome Back</h3>

          <input
            type="email"
            className={`form-control mb-3 ${darkMode ? "bg-dark text-light border-light" : "bg-light text-dark"}`}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className={`form-control mb-4 ${darkMode ? "bg-dark text-light border-light" : "bg-light text-dark"}`}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className={`btn w-100 fw-bold ${darkMode ? "btn-warning" : "btn-primary"}`}
            onClick={handleLogin}
          >
            Login
          </button>

          <p className="mt-3 text-center">
            Don't have an account?{" "}
            <Link to="/signup" className={darkMode ? "text-warning" : "text-primary"}>
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
