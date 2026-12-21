
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function JobApplicants() {
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch applicants
  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const response = await API.get(
          `/applications/job/${jobId}/applicants`
        );

        setApplications(response.data.applications);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Failed to fetch applicants."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [jobId]);

  // Update application status
  const handleStatusUpdate = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);
      setMessage("");

      const response = await API.patch(
        `/applications/${applicationId}/status`,
        { status }
      );

      setApplications((prevApplications) =>
        prevApplications.map((application) =>
          application._id === applicationId
            ? response.data.application
            : application
        )
      );

      setMessage(response.data.message);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update application status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <p>Loading applicants...</p>;
  }

  return (
    <div className="job-applicants-page">
      <Link to="/recruiter/my-jobs">
        ← Back to My Job Listings
      </Link>

      <h1>Job Applicants</h1>

      {message && <p>{message}</p>}

      {applications.length === 0 && !message ? (
        <p>No applications received for this job yet.</p>
      ) : (
        <div className="applicants-list">
          {applications.map((application) => (
            <div className="applicant-card" key={application._id}>
              <h3>{application.applicant?.name}</h3>

              <p>Email: {application.applicant?.email}</p>

              <p>
                Applied for: {application.job?.title}
              </p>

              <p>
                Status: <strong>{application.status}</strong>
              </p>

              <div className="application-actions">
                <button
                  onClick={() =>
                    handleStatusUpdate(application._id, "Reviewed")
                  }
                  disabled={updatingId === application._id}
                >
                  Reviewed
                </button>

                <button
                  onClick={() =>
                    handleStatusUpdate(application._id, "Shortlisted")
                  }
                  disabled={updatingId === application._id}
                >
                  Shortlist
                </button>

                <button
                  onClick={() =>
                    handleStatusUpdate(application._id, "Accepted")
                  }
                  disabled={updatingId === application._id}
                >
                  Accept
                </button>

                <button
                  onClick={() =>
                    handleStatusUpdate(application._id, "Rejected")
                  }
                  disabled={updatingId === application._id}
                >
                  Reject
                </button>
              </div>

              <p>
                Applied on:{" "}
                {new Date(application.createdAt).toLocaleDateString()}
              </p>

              <h4>Cover Letter</h4>

              <p>
                {application.coverLetter ||
                  "No cover letter provided."}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobApplicants;
