
import { useEffect, useState } from "react";
import API from "../services/api";

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedJob, setSelectedJob] = useState(null);

  const jobsPerPage = 10;

  // Fetch all jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/admin/jobs");
        setJobs(response.data.jobs || []);
      } catch (error) {
        setError(error.response?.data?.message || "Failed to fetch jobs");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      (job.title || "").toLowerCase().includes(search) ||
      (job.company || "").toLowerCase().includes(search) ||
      (job.location || "").toLowerCase().includes(search) ||
      (job.postedBy?.name || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "all" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;

  const paginatedJobs = filteredJobs.slice(
    startIndex,
    startIndex + jobsPerPage
  );

  // Keep current page valid
  useEffect(() => {
    const lastPage = Math.max(
      1,
      Math.ceil(filteredJobs.length / jobsPerPage)
    );

    if (currentPage > lastPage) {
      setCurrentPage(lastPage);
    }
  }, [filteredJobs.length, currentPage]);

  // Delete job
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
      alert(error.response?.data?.message || "Failed to delete job");
    }
  };

  // Update job status
  const handleJobStatus = async (jobId, currentStatus) => {
    const newStatus = currentStatus === "open" ? "closed" : "open";

    const confirmed = window.confirm(
  "Are you sure you want to delete this job? This action cannot be undone."
);

    if (!confirmed) return;

    try {
      await API.patch(`/admin/jobs/${jobId}/status`, {
        status: newStatus,
      });

      setJobs((prevJobs) =>
        prevJobs.map((job) =>
          job._id === jobId ? { ...job, status: newStatus } : job
        )
      );

      setSelectedJob((prev) =>
        prev?._id === jobId ? { ...prev, status: newStatus } : prev
      );
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update job status");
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

        <span>
          Showing: {filteredJobs.length} / {jobs.length}
        </span>
      </div>

      {/* Search and status filters */}
      <div className="admin-job-filters">
        <input
          type="text"
          placeholder="Search title, company, recruiter..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="all">All Jobs</option>
          <option value="open">Open Jobs</option>
          <option value="closed">Closed Jobs</option>
        </select>
      </div>

      {filteredJobs.length === 0 ? (
        <p>No Matching jobs found.</p>
      ) : (
        <>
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
                {paginatedJobs.map((job) => (
                  <tr key={job._id}>
                    <td>{job.title}</td>
                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td>{job.postedBy?.name || "Unknown"}</td>
                    <td>{job.jobType}</td>

                    <td>
                      <span
                        className={`admin-job-status ${
                          job.status === "open"
                            ? "status-open"
                            : "status-closed"
                        }`}
                      >
                        {job.status}
                      </span>

                      <button
                        className="admin-view-btn"
                        onClick={() => handleJobStatus(job._id, job.status)}
                      >
                        {job.status === "open" ? "Close" : "Reopen"}
                      </button>
                    </td>

                    <td>
                      {job.createdAt
                        ? new Date(job.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>
                      <button
                        className="admin-view-btn"
                        onClick={() => setSelectedJob(job)}
                      >
                        View
                      </button>

                      <button
                        className="admin-delete-btn"
                        onClick={() => handleDeleteJob(job._id, job.title)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="admin-pagination">
            <span>
              Showing {startIndex + 1} -{" "}
              {Math.min(startIndex + jobsPerPage, filteredJobs.length)} of{" "}
              {filteredJobs.length} jobs
            </span>

            <div>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => prev - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {Math.max(totalPages, 1)}
              </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((prev) => prev + 1)}
              >
                Next
              </button>
            </div>
          </div>

          {/* Job Details Modal */}
          {selectedJob && (
            <div
              className="admin-modal-overlay"
              onClick={() => setSelectedJob(null)}
            >
              <div
                className="admin-modal"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="admin-modal-header">
                  <h2>Job Details</h2>

                  <button
                    className="admin-modal-close"
                    onClick={() => setSelectedJob(null)}
                  >
                    &times;
                  </button>
                </div>

                <div className="admin-modal-body">
                  <p><strong>Title:</strong> {selectedJob.title}</p>
                  <p><strong>Company:</strong> {selectedJob.company}</p>
                  <p><strong>Location:</strong> {selectedJob.location}</p>
                  <p><strong>Recruiter:</strong> {selectedJob.postedBy?.name || "Unknown"}</p>
                  <p><strong>Job Type:</strong> {selectedJob.jobType}</p>
                  <p><strong>Experience:</strong> {selectedJob.experience || "Not specified"}</p>
                  <p><strong>Status:</strong> {selectedJob.status}</p>
                  <p><strong>Description:</strong> {selectedJob.description}</p>

                  <p>
                    <strong>Salary:</strong>{" "}
                    {selectedJob.salaryMin != null &&
                    selectedJob.salaryMax != null
                      ? `₹${selectedJob.salaryMin} - ₹${selectedJob.salaryMax}`
                      : "Not specified"}
                  </p>

                  <p>
                    <strong>Skills:</strong>{" "}
                    {selectedJob.skills?.length
                      ? selectedJob.skills.join(", ")
                      : "Not specified"}
                  </p>

                  <p>
                    <strong>Posted On:</strong>{" "}
                    {selectedJob.createdAt
                      ? new Date(selectedJob.createdAt).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default AdminJobs;
