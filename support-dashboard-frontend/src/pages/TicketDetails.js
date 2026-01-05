import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await api.get(`/api/tickets/${id}`); // ✅ include /api
        setTicket(res.data);
      } catch (err) {
        console.error("Fetch ticket error:", err.response || err.message);
        alert("Failed to load ticket");
        navigate("/tickets");
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id, navigate]);

  if (loading) return <p>Loading...</p>;

  return ticket ? (
    <div className="p-4">
      <h3>Ticket Details</h3>
      <p><strong>Customer:</strong> {ticket.customerName}</p>
      <p><strong>Subject:</strong> {ticket.subject}</p>
      <p><strong>Description:</strong> {ticket.description}</p>
      <p><strong>Status:</strong> {ticket.status}</p>
      <p><strong>Created At:</strong> {new Date(ticket.createdAt).toLocaleString()}</p>
    </div>
  ) : (
    <p>Ticket not found.</p>
  );
}

export default TicketDetails;
