
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchMyJobs = async () => {
      try {
        const response = await API.get("/jobs/my-jobs");
        setJobs(response.data.jobs);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Failed to fetch your jobs."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyJobs();
  }, []);

  if (loading) {
    return <p>Loading your job listings...</p>;
  }

  return (
    <div className="my-jobs-page">
      <Link to="/recruiter/dashboard">
        ← Back to Recruiter Dashboard
      </Link>

      <h1>My Job Listings</h1>
      <p>Manage the jobs you have posted.</p>

      {message && <p>{message}</p>}

      {jobs.length === 0 ? (
        <p>You haven't posted any jobs yet.</p>
      ) : (
        <div className="jobs-list">
          {jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h3>{job.title}</h3>
              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <p>Job Type: {job.jobType}</p>
              <p>Experience: {job.experience}</p>
              <p>Status: {job.status}</p>
              <p>
                Posted:{" "}
                {new Date(job.createdAt).toLocaleDateString()}
              </p>

              <Link
             to={`/recruiter/jobs/${job._id}/applicants`}
             >
             View Applicants
            </Link>

            
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyJobs;
