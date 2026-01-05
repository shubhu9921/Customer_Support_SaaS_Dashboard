import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function CreateTicket() {
  const [ticket, setTicket] = useState({
    customerName: "",
    subject: "",
    description: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setTicket({ ...ticket, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { customerName, subject, description } = ticket;

    if (!customerName.trim() || !subject.trim()) {
      return alert("Please fill all required fields");
    }

    try {
      await api.post("/api/tickets", {
        customerName: customerName.trim(),
        subject: subject.trim(),
        description: description.trim(),
      });

      alert("Ticket created successfully!");
      navigate("/tickets");
    } catch (err) {
      console.error("Create ticket error:", err.response || err.message);
      alert("Failed to create ticket: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="p-4">
      <h3>Create Ticket</h3>
      <div className="mb-3">
        <input
          name="customerName"
          className="form-control mb-2"
          placeholder="Customer Name"
          value={ticket.customerName}
          onChange={handleChange}
        />
        <input
          name="subject"
          className="form-control mb-2"
          placeholder="Subject"
          value={ticket.subject}
          onChange={handleChange}
        />
        <textarea
          name="description"
          className="form-control mb-2"
          placeholder="Description"
          value={ticket.description}
          onChange={handleChange}
        />
        <button className="btn btn-success mt-2" onClick={handleSubmit}>
          Create Ticket
        </button>
      </div>
    </div>
  );
}

export default CreateTicket;
