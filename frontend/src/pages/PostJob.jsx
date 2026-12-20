
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function PostJob() {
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
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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
        formData.salaryMin === "" ? undefined : Number(formData.salaryMin),
      salaryMax:
        formData.salaryMax === "" ? undefined : Number(formData.salaryMax),
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    try {
      setLoading(true);

      await API.post("/jobs", jobData);

      setMessage("Job posted successfully!");

      setTimeout(() => {
        navigate("/recruiter/dashboard");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to post job."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-job-page">
      <Link to="/recruiter/dashboard">
        ← Back to Recruiter Dashboard
      </Link>

      <h1>Post a Job</h1>
      <p>Enter the details of your job opportunity.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Job Title</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. MERN Stack Developer"
            required
          />
        </div>

        <div>
          <label htmlFor="company">Company Name</label>
          <input
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Enter company name"
            required
          />
        </div>

        <div>
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="e.g. Mumbai / Remote"
            required
          />
        </div>

        <div>
          <label htmlFor="description">Job Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the job responsibilities and requirements"
            rows="6"
            required
          />
        </div>

        <div>
          <label htmlFor="salaryMin">Minimum Salary (Annual)</label>
          <input
            id="salaryMin"
            name="salaryMin"
            type="number"
            min="0"
            value={formData.salaryMin}
            onChange={handleChange}
            placeholder="e.g. 300000"
          />
        </div>

        <div>
          <label htmlFor="salaryMax">Maximum Salary (Annual)</label>
          <input
            id="salaryMax"
            name="salaryMax"
            type="number"
            min="0"
            value={formData.salaryMax}
            onChange={handleChange}
            placeholder="e.g. 600000"
          />
        </div>

        <div>
          <label htmlFor="jobType">Job Type</label>
          <select
            id="jobType"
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
          <label htmlFor="experience">Experience Required</label>
          <input
            id="experience"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            placeholder="e.g. Fresher / 0-2 years"
            required
          />
        </div>

        <div>
          <label htmlFor="skills">Required Skills</label>
          <input
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            placeholder="React, Node.js, MongoDB"
          />
          <small>Separate skills using commas.</small>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Publishing..." : "Publish Job"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default PostJob;
