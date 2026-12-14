
import { useState } from "react";
import "./App.css";
import jobs from "./data/jobs";
import JobCard from "./components/JobCard";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || job.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">Hirely<span>.</span></h2>

        <div className="nav-links">
          <a href="#jobs">Find Jobs</a>
          <a href="#companies">Companies</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      <section className="jobs-section" id="jobs">
        <div className="jobs-heading">
          <p className="tagline">FIND YOUR NEXT OPPORTUNITY</p>
          <h1>Explore <span>Job Opportunities</span></h1>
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
            <option value="All">All Categories</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Full Stack">Full Stack</option>
          </select>
        </div>

        <div className="jobs-count">
          Showing {filteredJobs.length} jobs
        </div>

        <div className="jobs-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <p>No jobs found. Try another search.</p>
          )}
        </div>
      </section>

      <footer>
        <h2>Hirely<span>.</span></h2>
        <p>Connecting talent with opportunity.</p>
      </footer>
    </div>
  );
}

export default App;

