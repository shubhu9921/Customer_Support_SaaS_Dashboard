import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import SignUp from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Tickets from "./pages/Tickets";
import TicketDetails from "./pages/TicketDetails";
import CreateTicket from "./pages/CreateTicket";

function App() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user"));
  });

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* PUBLIC */}
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<SignUp />} />

          {/* PROTECTED */}
          <Route
            path="/*"
            element={
              user ? (
                <MainLayout user={user} setUser={setUser} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

/* ========== Layout ========== */
function MainLayout({ user, setUser }) {
  return (
    <div className="d-flex vh-100">
      <Sidebar />

      <div className="flex-grow-1 d-flex flex-column">
        <Navbar userName={user?.email || user?.name} onLogout={() => setUser(null)} />

        <div className="flex-grow-1 p-4 overflow-auto">
          <Routes>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard user={user} />} />
            <Route path="tickets" element={<Tickets user={user} />} />
            <Route path="tickets/:id" element={<TicketDetails user={user} />} />
            <Route path="create-ticket" element={<CreateTicket user={user} />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
