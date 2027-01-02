
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchApplications = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await API.get("/applications/my-applications");
      setApplications(response.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load applications."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const getStatus = (status) => {
    return (status || "pending").toLowerCase();
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const pendingCount = applications.filter(
    (app) => getStatus(app.status) === "pending"
  ).length;

  const acceptedCount = applications.filter(
    (app) => getStatus(app.status) === "accepted"
  ).length;

  const rejectedCount = applications.filter(
    (app) => getStatus(app.status) === "rejected"
  ).length;

  if (loading) {
    return (
      <div className="applications-loading">
        <div className="applications-spinner"></div>
        <p>Loading your applications...</p>
      </div>
    );
  }

  return (
    <div className="applications-page">
      <div className="applications-container">

        {/* Header */}
        <div className="applications-header">
          <div>
            <Link to="/dashboard" className="applications-back">
              <span>←</span> Back to Dashboard
            </Link>

            <h1>My Applications</h1>
            <p>
              Track your job applications and stay updated on your progress.
            </p>
          </div>

          <button
            className="applications-refresh-btn"
            onClick={() => fetchApplications(true)}
            disabled={refreshing}
          >
            <span className={refreshing ? "refresh-spinning" : ""}>
              ↻
            </span>
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="applications-error">
            <p>{error}</p>
            <button onClick={() => fetchApplications()}>
              Try Again
            </button>
          </div>
        )}

        {/* Statistics */}
        {!error && (
          <div className="applications-stats">
            <div className="application-stat-card">
              <div className="application-stat-icon total-icon">A</div>
              <div>
                <span>Total Applications</span>
                <h2>{applications.length}</h2>
              </div>
            </div>

            <div className="application-stat-card">
              <div className="application-stat-icon pending-icon">P</div>
              <div>
                <span>Pending</span>
                <h2>{pendingCount}</h2>
              </div>
            </div>

            <div className="application-stat-card">
              <div className="application-stat-icon accepted-icon">✓</div>
              <div>
                <span>Accepted</span>
                <h2>{acceptedCount}</h2>
              </div>
            </div>

            <div className="application-stat-card">
              <div className="application-stat-icon rejected-icon">×</div>
              <div>
                <span>Rejected</span>
                <h2>{rejectedCount}</h2>
              </div>
            </div>
          </div>
        )}

        {/* Application List */}
        {!error && (
          <section className="applications-list-section">
            <div className="applications-list-heading">
              <div>
                <h2>Your Applications</h2>
                <p>
                  {applications.length} application
                  {applications.length !== 1 ? "s" : ""} submitted
                </p>
              </div>
            </div>

            {applications.length === 0 ? (
              <div className="applications-empty">
                <div className="applications-empty-icon">
                  <span>J</span>
                </div>

                <h2>No applications yet</h2>
                <p>
                  You haven't applied for any jobs yet.
                  Explore available opportunities and take your next step.
                </p>

                <Link to="/" className="applications-browse-btn">
                  Browse Jobs
                </Link>
              </div>
            ) : (
              <div className="applications-list">
                {applications.map((application) => {
                  const status = getStatus(application.status);

                  return (
                    <article
                      className="application-item"
                      key={application._id}
                    >
                      <div className="application-company-logo">
                        {(application.job?.company || "H")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="application-main-info">
                        <h3>
                          {application.job?.title || "Job unavailable"}
                        </h3>

                        <p className="application-company">
                          {application.job?.company || "Company not available"}
                        </p>

                        <div className="application-meta">
                          <span>
                            {application.job?.location || "Location not available"}
                          </span>

                          <span className="application-meta-divider">•</span>

                          <span>
                            Applied {formatDate(application.createdAt)}
                          </span>
                        </div>
                      </div>

                      <div className="application-status-area">
                        <span
                          className={`application-status-badge status-${status}`}
                        >
                          <span className="status-dot"></span>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>

                        <span className="application-status-label">
                          Application Status
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Footer */}
        <div className="applications-footer">
          <p>Keep moving forward with Hirely.</p>
          <Link to="/">Explore more jobs →</Link>
        </div>

      </div>
    </div>
  );
}

export default MyApplications;
