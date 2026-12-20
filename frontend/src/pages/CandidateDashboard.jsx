
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function CandidateDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-container">
      <h1>Candidate Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <p>Manage your job search from here.</p>

      <div className="dashboard-cards">
        <Link to="/" className="dashboard-card">
          <h3>Browse Jobs</h3>
          <p>Explore available job opportunities.</p>
        </Link>

        <Link to="/my-applications" className="dashboard-card">
          <h3>My Applications</h3>
          <p>Track your job applications and status.</p>
        </Link>

        <Link to="/my-resume" className="dashboard-card">
          <h3>My Resume</h3>
          <p>Upload, view and manage your resume.</p>
        </Link>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default CandidateDashboard;
