
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function CandidateDashboard() {
  const { user, logout } = useAuth();

  const dashboardActions = [
    {
      number: "01",
      title: "Browse Jobs",
      description:
        "Discover opportunities that match your skills and career goals.",
      link: "/",
      action: "Explore opportunities",
      className: "browse",
    },
    {
      number: "02",
      title: "My Applications",
      description:
        "Track your applications and stay updated on their progress.",
      link: "/my-applications",
      action: "View applications",
      className: "applications",
    },
    {
      number: "03",
      title: "My Resume",
      description:
        "Upload and manage your resume to make your profile job-ready.",
      link: "/my-resume",
      action: "Manage resume",
      className: "resume",
    },
  ];

  return (
    <div className="candidate-dashboard">
      <header className="candidate-dashboard-header">
        <Link to="/" className="candidate-brand">
          Hirely<span>.</span>
        </Link>

        <div className="candidate-header-actions">
          <div className="candidate-user-info">
            <div className="candidate-avatar">
              {user?.name?.charAt(0).toUpperCase() || "C"}
            </div>

            <div>
              <span className="candidate-user-label">Signed in as</span>
              <strong>{user?.name || "Candidate"}</strong>
            </div>
          </div>

          <button
            type="button"
            className="candidate-logout-btn"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="candidate-dashboard-main">
        <section className="candidate-welcome">
          <div>
            <span className="candidate-eyebrow">
              CANDIDATE WORKSPACE
            </span>

            <h1>
              Welcome back, <span>{user?.name?.split(" ")[0] || "there"}</span>
            </h1>

            <p>
              Your next opportunity starts here. Manage your job search
              from one place.
            </p>
          </div>

          <Link to="/" className="candidate-primary-btn">
            Explore Jobs <span>→</span>
          </Link>
        </section>

        <section className="candidate-section">
          <div className="candidate-section-heading">
            <div>
              <span className="candidate-eyebrow">YOUR WORKSPACE</span>
              <h2>Manage your career</h2>
            </div>

            <p>Everything you need for your job search.</p>
          </div>

          <div className="candidate-action-grid">
            {dashboardActions.map((item) => (
              <Link
                to={item.link}
                className={`candidate-action-card ${item.className}`}
                key={item.number}
              >
                <div className="candidate-card-top">
                  <span className="candidate-card-number">
                    {item.number}
                  </span>
                  <span className="candidate-card-arrow">↗</span>
                </div>

                <div className="candidate-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="candidate-card-link">
                  {item.action} <span>→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="candidate-bottom-banner">
          <div>
            <span className="candidate-eyebrow">KEEP MOVING FORWARD</span>
            <h2>Build your next career chapter.</h2>
            <p>
              Explore opportunities, manage applications and keep your
              resume updated.
            </p>
          </div>

          <Link to="/my-applications" className="candidate-secondary-btn">
            Track Applications →
          </Link>
        </section>
      </main>

      <footer className="candidate-dashboard-footer">
        <span>© {new Date().getFullYear()} Hirely</span>
        <span>Made for your next career move.</span>
      </footer>
    </div>
  );
}

export default CandidateDashboard;
