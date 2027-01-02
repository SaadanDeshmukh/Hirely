
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function JobDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [applyMessage, setApplyMessage] = useState("");
  const [applying, setApplying] = useState(false);

  const handleApply = async (e) => {
    e.preventDefault();

    try {
      setApplying(true);
      setApplyMessage("");

      const response = await API.post(`/applications/${id}`, {
        coverLetter,
      });

      setApplyMessage(
        response.data.message || "Application submitted successfully!"
      );

      setCoverLetter("");
    } catch (error) {
      setApplyMessage(
        error.response?.data?.message ||
          "Failed to submit application."
      );
    } finally {
      setApplying(false);
    }
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/jobs/${id}`);
        setJob(response.data.job || response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load job details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const formatSalary = () => {
    if (job?.salaryMin == null && job?.salaryMax == null) {
      return "Not specified";
    }

    const min =
      job.salaryMin != null
        ? `₹${job.salaryMin.toLocaleString("en-IN")}`
        : null;

    const max =
      job.salaryMax != null
        ? `₹${job.salaryMax.toLocaleString("en-IN")}`
        : null;

    if (min && max) return `${min} – ${max}`;
    return min || max;
  };

  if (loading) {
    return (
      <div className="job-details-state">
        <div className="job-details-loader"></div>
        <p>Loading job details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-details-state">
        <h2>Unable to load this job</h2>
        <p>{error}</p>
        <Link to="/" className="job-back-btn">
          ← Back to Jobs
        </Link>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="job-details-state">
        <h2>Job not found</h2>
        <p>This job may have been removed or is no longer available.</p>
        <Link to="/" className="job-back-btn">
          ← Browse Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      <div className="job-details-container">
        <Link to="/" className="job-details-back">
          <span>←</span> Back to Jobs
        </Link>

        <section className="job-details-header">
          <div className="job-company-logo">
            {job.company?.charAt(0).toUpperCase() || "C"}
          </div>

          <div className="job-details-heading">
            <span className="job-details-eyebrow">
              JOB OPPORTUNITY
            </span>

            <h1>{job.title}</h1>

            <h3>{job.company}</h3>

            <div className="job-header-meta">
              <span>⌖ {job.location || "Location not specified"}</span>
              <span>{job.jobType || "Job type not specified"}</span>
              <span>
                {job.experience || "Experience not specified"}
              </span>
            </div>
          </div>
        </section>

        <div className="job-details-layout">
          <main className="job-details-content">
            <section className="job-info-section">
              <div className="job-section-title">
                <span className="job-section-indicator"></span>
                <h2>About this role</h2>
              </div>

              <p className="job-description-text">
                {job.description || "No job description provided."}
              </p>
            </section>

            <section className="job-info-section">
              <div className="job-section-title">
                <span className="job-section-indicator"></span>
                <h2>Required Skills</h2>
              </div>

              {job.skills?.length > 0 ? (
                <div className="job-skills-list">
                  {job.skills.map((skill) => (
                    <span className="job-skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="job-muted-text">
                  No specific skills listed.
                </p>
              )}
            </section>

            {user?.role === "candidate" && (
              <section className="job-application-section">
                <div className="job-section-title">
                  <span className="job-section-indicator"></span>
                  <h2>Apply for this Job</h2>
                </div>

                <p className="job-application-intro">
                  Interested in this opportunity? Introduce yourself
                  and explain why you're suitable for this role.
                </p>

                <form onSubmit={handleApply}>
                  <label htmlFor="coverLetter">
                    Cover Letter <span>*</span>
                  </label>

                  <textarea
                    name="coverLetter"
                    id="coverLetter"
                    placeholder="Write your cover letter here..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    required
                    rows={7}
                  />

                  <button
                    type="submit"
                    className="job-apply-button"
                    disabled={applying}
                  >
                    {applying ? "Submitting..." : "Submit Application"}
                    {!applying && <span>→</span>}
                  </button>

                  {applyMessage && (
                    <p className="job-apply-message" role="status">
                      {applyMessage}
                    </p>
                  )}
                </form>
              </section>
            )}
          </main>

          <aside className="job-details-sidebar">
            <div className="job-overview-card">
              <span className="job-details-eyebrow">
                JOB OVERVIEW
              </span>

              <h2>{formatSalary()}</h2>
              <p className="job-salary-caption">Salary / Compensation</p>

              <div className="job-overview-divider"></div>

              <div className="job-overview-item">
                <span>Location</span>
                <strong>{job.location || "Not specified"}</strong>
              </div>

              <div className="job-overview-item">
                <span>Job Type</span>
                <strong>{job.jobType || "Not specified"}</strong>
              </div>

              <div className="job-overview-item">
                <span>Experience</span>
                <strong>{job.experience || "Not specified"}</strong>
              </div>

              <div className="job-overview-divider"></div>

              <p className="job-overview-note">
                Review the job requirements before submitting your
                application.
              </p>

              {user?.role === "candidate" && (
                <a href="#coverLetter" className="job-sidebar-apply">
                  Apply for this Job →
                </a>
              )}

              {!user && (
                <Link to="/login" className="job-sidebar-apply">
                  Login to Apply →
                </Link>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;
