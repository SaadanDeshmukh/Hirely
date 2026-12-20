
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function RecruiterDashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-container">
      <h1>Recruiter Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <p>Manage your job postings and applicants.</p>

      <div className="dashboard-cards">
        <Link to="/recruiter/post-job" className="dashboard-card">
          <h3>Post a Job</h3>
          <p>Create and publish new job opportunities.</p>
        </Link>

        <div className="dashboard-card">
          <h3>My Job Listings</h3>
          <p>Manage your published jobs.</p>
        </div>

        <div className="dashboard-card">
          <h3>Applications</h3>
          <p>View candidates who applied to your jobs.</p>
        </div>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default RecruiterDashboard;
