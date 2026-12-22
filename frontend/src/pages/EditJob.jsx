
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


const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");

  if (
    formData.salaryMin !== "" &&
    formData.salaryMax !== "" &&
    Number(formData.salaryMin) > Number(formData.salaryMax)
  ) {
    setMessage("Minimum salary cannot exceed maximum salary.");
    return;
  }

  const jobData = {
    ...formData,
    salaryMin:
      formData.salaryMin === "" ? null : Number(formData.salaryMin),
    salaryMax:
      formData.salaryMax === "" ? null : Number(formData.salaryMax),
    skills: formData.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean),
  };

  try {
    setSaving(true);

    const response = await API.patch(`/jobs/${id}`, jobData);

    setMessage(response.data.message || "Job updated successfully!");

    setTimeout(() => {
      navigate("/recruiter/my-jobs");
    }, 1000);
  } catch (error) {
    setMessage(
      error.response?.data?.message || "Failed to update job."
    );
  } finally {
    setSaving(false);
  }
};


  return (
    <div className="edit-job-page">
      <Link to="/recruiter/my-jobs">
        ← Back to My Job Listings
      </Link>

      
<h1>Edit Job</h1>
<p>Update your job posting details.</p>

{loading ? (
  <p>Loading job details...</p>
) : (
  <form onSubmit={handleSubmit}>
    <div>
      <label>Job Title</label>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        required
      />
    </div>

    <div>
      <label>Company Name</label>
      <input
        name="company"
        value={formData.company}
        onChange={handleChange}
        required
      />
    </div>

    <div>
      <label>Location</label>
      <input
        name="location"
        value={formData.location}
        onChange={handleChange}
        required
      />
    </div>

    <div>
      <label>Job Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        rows="6"
        required
      />
    </div>

    <div>
      <label>Minimum Salary</label>
      <input
        type="number"
        name="salaryMin"
        min="0"
        value={formData.salaryMin}
        onChange={handleChange}
      />
    </div>

    <div>
      <label>Maximum Salary</label>
      <input
        type="number"
        name="salaryMax"
        min="0"
        value={formData.salaryMax}
        onChange={handleChange}
      />
    </div>

    <div>
      <label>Job Type</label>
      <select
        name="jobType"
        value={formData.jobType}
        onChange={handleChange}
        required
      >
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Internship">Internship</option>
        <option value="Contract">Contract</option>
      </select>
    </div>

    <div>
      <label>Experience Required</label>
      <input
        name="experience"
        value={formData.experience}
        onChange={handleChange}
        required
      />
    </div>

    <div>
      <label>Required Skills</label>
      <input
        name="skills"
        value={formData.skills}
        onChange={handleChange}
        placeholder="React, Node.js, MongoDB"
      />
    </div>

    <div>
      <label>Job Status</label>
      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="open">Open</option>
        <option value="closed">Closed</option>
      </select>
    </div>

    <button type="submit" disabled={saving}>
      {saving ? "Saving..." : "Save Changes"}
    </button>
  </form>
)}

{message && <p>{message}</p>}

    </div>
  );
}

export default EditJob;
