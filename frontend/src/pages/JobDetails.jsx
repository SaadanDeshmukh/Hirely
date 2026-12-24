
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

  if (loading) return <p>Loading job details...</p>;
  if (error) return <p>{error}</p>;
  if (!job) return <p>Job not found.</p>;

  return (
    <div className="job-details-page">
      <Link to="/">← Back to Jobs</Link>

      <h1>{job.title}</h1>
      <h3>{job.company}</h3>

      <p>📍 {job.location}</p>
      <p>Job Type: {job.jobType}</p>
      <p>Experience: {job.experience}</p>

      <h2>Salary</h2>
      <p>
        ₹{job.salaryMin?.toLocaleString("en-IN")} - ₹
        {job.salaryMax?.toLocaleString("en-IN")}
      </p>

      <h2>Job Description</h2>
      <p style={{ whiteSpace: "pre-wrap" }}>
  {job.description}
</p>
      <h2>Required Skills</h2>
     {job.skills?.map((skill) => (
  <span key={skill}>{skill} </span>
))}

      {user?.role === "candidate" && (
        <form onSubmit={handleApply}>
          <h2>Apply for this Job</h2>

          <textarea
            name="coverLetter"
            id="coverLetter"
            placeholder="Write your cover letter..."
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            required
            rows="6"
          />

          <button type="submit" disabled={applying}>
            {applying ? "Submitting..." : "Apply Now"}
          </button>

          {applyMessage && <p>{applyMessage}</p>}
        </form>
      )}
    </div>
  );
}

export default JobDetails;
