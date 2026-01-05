import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import { ThemeContext } from "../context/ThemeContext";

function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { darkMode } = useContext(ThemeContext);

  const handleSignUp = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPassword) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post("/api/auth/signup", {
        name: trimmedName,
        email: trimmedEmail,
        password: trimmedPassword,
      });

      alert("Signup successful! You can now login.");
      navigate("/login");
    } catch (err) {
      const status = err.response?.status;
      if (status === 400) {
        alert(err.response?.data || "Email already exists or invalid data");
      } else if (status === 403) {
        alert("Signup forbidden. Check server CORS/security config");
      } else {
        alert("Signup failed: " + (err.response?.data || err.message));
      }
      console.error("Signup error:", err.response || err.message);
    }
  };

  return (
    <div className={darkMode ? "bg-dark text-light vh-100" : "bg-light text-dark vh-100"}>
      <Navbar userName="Guest" />

      <div className="d-flex justify-content-center align-items-center" style={{ height: "90vh" }}>
        <div
          className={`card shadow-lg p-4 ${darkMode ? "bg-secondary text-light" : "bg-white text-dark"}`}
          style={{ width: "360px", borderRadius: "15px", transition: "0.3s" }}
        >
          <h3 className="mb-4 text-center fw-bold">Create Account</h3>

          <input
            type="text"
            className={`form-control mb-3 ${darkMode ? "bg-dark text-light border-light" : "bg-light text-dark"}`}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            onClick={handleSignUp}
          >
            Sign Up
          </button>

          <p className="mt-3 text-center">
            Already have an account?{" "}
            <Link to="/login" className={darkMode ? "text-warning" : "text-primary"}>
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
