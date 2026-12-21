
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    salaryMin: "",
    salaryMax: "",
    jobType: "Full-time",
    experience: "",
    skills: "",
    status: "open",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
  const fetchJob = async () => {
    try {
      const response = await API.get(`/jobs/${id}`);

      const job = response.data.job;

      setFormData({
        title: job.title || "",
        company: job.company || "",
        location: job.location || "",
        description: job.description || "",
        salaryMin: job.salaryMin ?? "",
        salaryMax: job.salaryMax ?? "",
        jobType: job.jobType || "Full-time",
        experience: job.experience || "",
        skills: job.skills?.join(", ") || "",
        status: job.status || "open",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to fetch job details."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchJob();
}, [id]);

  return (
    <div className="edit-job-page">
      <Link to="/recruiter/my-jobs">
        ← Back to My Job Listings
      </Link>

      <h1>Edit Job</h1>
      <p>Update your job posting details.</p>

      {message && <p>{message}</p>}
    </div>
  );
}

export default EditJob;
