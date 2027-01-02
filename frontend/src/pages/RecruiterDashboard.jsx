
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function RecruiterDashboard() {
  const { user, logout } = useAuth();

  const recruiterActions = [
    {
      number: "01",
      title: "Post a Job",
      description:
        "Create and publish new opportunities to attract qualified candidates.",
      link: "/recruiter/post-job",
      action: "Create job posting",
      className: "post",
    },
    {
      number: "02",
      title: "My Job Listings",
      description:
        "Manage your published jobs, edit details and monitor your listings.",
      link: "/recruiter/my-jobs",
      action: "Manage job listings",
      className: "listings",
    },
  ];

  return (
    <div className="recruiter-dashboard">
      <header className="recruiter-dashboard-header">
        <Link to="/" className="recruiter-brand">
          Hirely<span>.</span>
        </Link>

        <div className="recruiter-header-actions">
          <div className="recruiter-user-info">
            <div className="recruiter-avatar">
              {user?.name?.charAt(0).toUpperCase() || "R"}
            </div>

            <div>
              <span className="recruiter-user-label">Recruiter account</span>
              <strong>{user?.name || "Recruiter"}</strong>
            </div>
          </div>

          <button
            type="button"
            className="recruiter-logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="recruiter-dashboard-main">
        <section className="recruiter-welcome">
          <div>
            <span className="recruiter-eyebrow">
              RECRUITER WORKSPACE
            </span>

            <h1>
              Welcome back,{" "}
              <span>{user?.name?.split(" ")[0] || "Recruiter"}</span>
            </h1>

            <p>
              Find the right people for your team. Create job listings
              and manage your hiring process from one place.
            </p>
          </div>

          <Link
            to="/recruiter/post-job"
            className="recruiter-primary-btn"
          >
            <span>+</span> Post a Job
          </Link>
        </section>

        <section className="recruiter-section">
          <div className="recruiter-section-heading">
            <div>
              <span className="recruiter-eyebrow">HIRING MANAGEMENT</span>
              <h2>Manage your recruitment</h2>
            </div>

            <p>Your hiring tools, all in one place.</p>
          </div>

          <div className="recruiter-action-grid">
            {recruiterActions.map((item) => (
              <Link
                to={item.link}
                className={`recruiter-action-card ${item.className}`}
                key={item.number}
              >
                <div className="recruiter-card-top">
                  <span className="recruiter-card-number">
                    {item.number}
                  </span>

                  <span className="recruiter-card-arrow">↗</span>
                </div>

                <div className="recruiter-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="recruiter-card-link">
                  {item.action} <span>→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="recruiter-info-banner">
          <div className="recruiter-info-icon">✦</div>

          <div>
            <span className="recruiter-eyebrow">BUILD YOUR TEAM</span>
            <h2>Every great hire starts with an opportunity.</h2>
            <p>
              Publish a clear job description to help candidates
              understand the role and apply.
            </p>
          </div>

          <Link
            to="/recruiter/post-job"
            className="recruiter-secondary-btn"
          >
            Create a Job →
          </Link>
        </section>
      </main>

      <footer className="recruiter-dashboard-footer">
        <span>© {new Date().getFullYear()} Hirely</span>
        <span>Making hiring simpler.</span>
      </footer>
    </div>
  );
}

export default RecruiterDashboard;
