import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ user }) {
  const navigate = useNavigate();

  // Protect dashboard route
  useEffect(() => {
    if (!user) navigate("/login", { replace: true });
  }, [user, navigate]);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center fs-4 fw-bold">
              Dashboard
            </div>
            <div className="card-body text-center">
              <h5 className="card-title mb-3">
                Welcome, <span className="text-success">{user?.name || user?.email}</span>
              </h5>
              <p className="card-text fs-5 text-secondary">
                You are logged in successfully.
              </p>
              <button
                className="btn btn-outline-primary mt-3"
                onClick={() => navigate("/profile")}
              >
                Go to Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
