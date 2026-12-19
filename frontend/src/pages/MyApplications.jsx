
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await API.get("/applications/my-applications");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.applications;

        setApplications(data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load applications."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) return <p>Loading your applications...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="my-applications">
      <Link to="/dashboard">← Back to Dashboard</Link>

      <h1>My Applications</h1>

      {applications.length === 0 ? (
        <p>You haven't applied for any jobs yet.</p>
      ) : (
        applications.map((application) => (
          <div className="application-card" key={application._id}>
            <h2>{application.job?.title || "Job unavailable"}</h2>

            <p>
              Company: {application.job?.company || "Not available"}
            </p>

            <p>
              Location: {application.job?.location || "Not available"}
            </p>

            <p>
              Applied on:{" "}
              {application.createdAt
                ? new Date(application.createdAt).toLocaleDateString()
                : "Not available"}
            </p>

           <p>
             Status:{" "}
             <span className={`status-badge ${application.status.toLowerCase()}`}>
             {application.status}
             </span>
            </p>
            
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;
