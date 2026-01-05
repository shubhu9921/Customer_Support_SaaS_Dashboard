import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Tickets({ user }) {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Load all tickets
  const loadTickets = useCallback(async () => {
    try {
      const res = await api.get("/api/tickets"); // ✅ include /api
      setTickets(res.data);
    } catch (err) {
      console.error("Load tickets error:", err.response || err.message);
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (!user) navigate("/login", { replace: true });
    else loadTickets();
  }, [user, navigate, loadTickets]);

  const handleSearch = async () => {
    try {
      if (!search.trim()) return loadTickets();

      const res = await api.get(`/api/tickets/search?q=${encodeURIComponent(search.trim())}`);
      setTickets(res.data);
    } catch (err) {
      console.error("Search tickets error:", err.response || err.message);
      alert("Failed to search tickets");
    }
  };

  // Function to assign Bootstrap badge classes for status
  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case "open":
        return "badge bg-success";
      case "pending":
        return "badge bg-warning text-dark";
      case "closed":
        return "badge bg-secondary";
      default:
        return "badge bg-info";
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center fs-4 fw-bold">
              Tickets
            </div>
            <div className="card-body">
              <div className="d-flex mb-4">
                <input
                  className="form-control me-2"
                  placeholder="Search tickets..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleSearch}>
                  Search
                </button>
              </div>

              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.length > 0 ? (
                      tickets.map((t) => (
                        <tr key={t.id}>
                          <td>{t.customerName}</td>
                          <td>
                            <Link to={`/tickets/${t.id}`} className="text-decoration-none">
                              {t.subject}
                            </Link>
                          </td>
                          <td>
                            <span className={getStatusBadge(t.status)}>
                              {t.status}
                            </span>
                          </td>
                          <td>{new Date(t.createdAt).toLocaleString()}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center text-muted">
                          No tickets found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tickets;
