import { useEffect, useState } from "react";
import API from "../services/api";

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/admin/jobs");
        setJobs(response.data.jobs);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to fetch jobs"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleDeleteJob = async (jobId, jobTitle) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${jobTitle}"?`
  );

  if (!confirmed) return;

  try {
    await API.delete(`/jobs/${jobId}`);

    setJobs((prevJobs) =>
      prevJobs.filter((job) => job._id !== jobId)
    );
  } catch (error) {
    alert(
      error.response?.data?.message || "Failed to delete job"
    );
  }
};



  if (loading) return <p>Loading jobs...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="admin-jobs-page">
      <div className="admin-header">
        <div>
          <h1>Jobs Management</h1>
          <p>Monitor all jobs posted on Hirely.</p>
        </div>

        <span>Total Jobs: {jobs.length}</span>
      </div>

      {jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-users-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Recruiter</th>
                <th>Job Type</th>
                <th>Status</th>
                <th>Posted On</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {jobs.map((job) => (
                <tr key={job._id}>
                  <td>{job.title}</td>
                  <td>{job.company}</td>
                  <td>{job.location}</td>
                  <td>{job.postedBy?.name || "Unknown"}</td>
                  <td>{job.jobType}</td>
                  <td>{job.status}</td>
                  <td> {new Date(job.createdAt).toLocaleDateString()} </td>
                  <td>
                 <button
                   className="admin-delete-btn" onClick={() => handleDeleteJob(job._id, job.title)}
                 > Delete </button>
                </td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}



export default AdminJobs;