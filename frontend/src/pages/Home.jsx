import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import API from "../services/api";
import JobCard from "../components/JobCard";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");
        console.log(response.data); // check the shape in the browser console, then delete this line

        // Handles both API shapes: [...] or { jobs: [...] }
        const data = Array.isArray(response.data)
          ? response.data
          : response.data.jobs;

        setJobs(data || []);
        console.log("Jobs received:", data);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

 const filteredJobs = jobs.filter((job) => {
  const matchesSearch =
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase()) ||
    job.skills.some((skill) =>
      skill.toLowerCase().includes(search.toLowerCase())
    );

  const matchesCategory =
    category === "All" || job.jobType === category;

  return matchesSearch && matchesCategory;
});

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">
          Hirely<span>.</span>
        </h2>

        <div className="nav-links">
          <a href="#jobs">Find Jobs</a>
          <a href="#companies">Companies</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/register">
            <button className="signup-btn">Sign Up</button>
          </Link>
        </div>
      </nav>

      <section className="jobs-section" id="jobs">
        <div className="jobs-heading">
          <p className="tagline">FIND YOUR NEXT OPPORTUNITY</p>
          <h1>
            Explore <span>Job Opportunities</span>
          </h1>
          <p>Find a role that matches your skills and ambitions.</p>
        </div>

        <div className="filters">
          <input
            type="text"
            placeholder="Search job title, company or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="All">All Job Types</option>
  <option value="Internship">Internship</option>
  <option value="Full-time">Full-time</option>
  <option value="Part-time">Part-time</option>
  <option value="Contract">Contract</option>
</select>
        </div>

        <div className="jobs-count">Showing {filteredJobs.length} jobs</div>

        <div className="jobs-grid">
          {loading ? (
            <p>Loading jobs...</p>
          ) : error ? (
            <p>{error}</p>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => <JobCard key={job._id} job={job} />)
          ) : (
            <p>No jobs found. Try another search.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;