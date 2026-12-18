
import { useAuth } from "../context/AuthContext";

function CandidateDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-container">
      <h1>Candidate Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <p>Manage your job search from here.</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Browse Jobs</h3>
          <p>Explore available job opportunities.</p>
        </div>

        <div className="dashboard-card">
          <h3>My Applications</h3>
          <p>Track your submitted applications.</p>
        </div>

        <div className="dashboard-card">
          <h3>My Resume</h3>
          <p>Manage your uploaded resume.</p>
        </div>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default CandidateDashboard;
