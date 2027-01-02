
import { useState, useEffect } from "react";
import "../App.css";
import API from "../services/api";
import JobCard from "../components/JobCard";
import JobCardSkeleton from "../components/JobCardSkeleton";
import Navbar from "../components/Navbar";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("");
  const [sortBy, setSortBy] = useState("newest");



  // Fetch jobs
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

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const searchText = debouncedSearch.toLowerCase().trim();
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

  // Sort jobs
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

  // Reset all filters
  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setLocation("");
    setCategory("All");
    setSortBy("newest");
  };

  return (
    <div className="app">
      <Navbar />

      {/* Jobs Section */}
      <section className="jobs-section" id="jobs">
        <div className="jobs-heading">
          <p className="tagline">FIND YOUR NEXT OPPORTUNITY</p>

          <h1>
            Explore <span>Job Opportunities</span>
          </h1>

          <p>Find a role that matches your skills and ambitions.</p>
        </div>

        {/* Filters */}
        <div className="filters">
          {/* Search with clear button */}
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search title, company or skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          {/* Sorting */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="salary-low">Lowest Salary</option>
            <option value="salary-high">Highest Salary</option>
          </select>

          <div className="search-input-wrapper">
          <input type="text"  placeholder="Filter by location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
           />

          {location && (
          <button  type="button"  className="search-clear-btn"
          onClick={() => setLocation("")}
          aria-label="Clear location"
         >
           ×
         </button>
         )}
        </div>

          {/* Category */}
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

         {/* Active Filter Chips */}
<div className="active-filters">
  {search.trim() && (
    <button
      type="button"
      className="filter-chip"
      onClick={() => setSearch("")}
    >
      Search: {search} <span>×</span>
    </button>
  )}

  {location.trim() && (
    <button
      type="button"
      className="filter-chip"
      onClick={() => setLocation("")}
    >
      Location: {location} <span>×</span>
    </button>
  )}

  {category !== "All" && (
    <button
      type="button"
      className="filter-chip"
      onClick={() => setCategory("All")}
    >
      Type: {category} <span>×</span>
    </button>
  )}
      </div>

        {/* Reset Filters */}
        <button
          type="button"
          className="clear-filters-btn"
          onClick={clearFilters}
        >
          Clear Filters & Reset Sorting
        </button>

        <div className="jobs-results-header">
        <p>
          Showing <strong>{sortedJobs.length}</strong> of{" "}
          <strong>{jobs.length}</strong> jobs
        </p>

       <span className="sort-indicator">
        Sorted by:{" "}
        {sortBy === "newest" ? "Newest" : sortBy === "salary-low"  ? "Salary: Low to High"  : "Salary: High to Low"}
       </span>
       </div>
       
        {/* Job Cards */}
        <div className="jobs-grid">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <JobCardSkeleton key={index} />
            ))
          ) : error ? (
            <div className="jobs-empty-state">
              <h3>Unable to load jobs</h3>
              <p>{error}</p>
            </div>
          ) : sortedJobs.length > 0 ? (
            sortedJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))
          ) : (
            <div className="jobs-empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No jobs found</h3>
              <p>
                No jobs match your current search or filters.
                Try changing your search criteria.
              </p>

              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

       
      </section>
    </div>

    
  );
}

export default Home;
