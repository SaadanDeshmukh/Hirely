
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../App.css";
import API from "../services/api";
import JobCard from "../components/JobCard";
import { useTheme } from "../context/ThemeContext";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/jobs");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.jobs;

        setJobs(data || []);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const searchText = search.toLowerCase().trim();
    const locationText = location.toLowerCase().trim();

   

    const matchesSearch =
      (job.title || "").toLowerCase().includes(searchText) ||
      (job.company || "").toLowerCase().includes(searchText) ||
      (job.skills || []).some((skill) =>
        skill.toLowerCase().includes(searchText)
      );

    const matchesLocation = (job.location || "")
      .toLowerCase()
      .includes(locationText);

    const matchesCategory =
      category === "All" || job.jobType === category;

    return matchesSearch && matchesLocation && matchesCategory;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
  if (sortBy === "newest") {
    return new Date(b.createdAt) - new Date(a.createdAt);
  }

  if (sortBy === "salary-low") {
    return (a.salaryMin || 0) - (b.salaryMin || 0);
  }

  if (sortBy === "salary-high") {
    return (b.salaryMax || 0) - (a.salaryMax || 0);
  }

  return 0;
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
          <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
         </button>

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
            placeholder="Search title, company or skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
             value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
             >
              <option value="newest">Newest First</option>
             <option value="salary-low">Lowest Salary</option>
             <option value="salary-high">Highest Salary</option>
            </select>
          

          <input
            type="text"
            placeholder="Filter by location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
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

        <button
           type="button"
           onClick={() => {
             setSearch("");
             setLocation("");
             setCategory("All");
             setSortBy("newest");
            }}
            >
           Clear Filters & Reset Sorting
           </button>

        <div className="jobs-count">
          Showing {filteredJobs.length} jobs
        </div>

        <div className="jobs-grid">
          {loading ? (
            <p>Loading jobs...</p>
          ) : error ? (
            <p>{error}</p>
          ) : filteredJobs.length > 0 ? (
            sortedJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))
          ) : (
            <p>No jobs found. Try another search.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
