import { Link } from "react-router-dom";



function JobCard({ job }) {
  return (
    <div className="job-card">
      <div className="job-top">
        <div className="company-logo">
          {job.company?.charAt(0).toUpperCase()}
        </div>

        <span className="job-type">
          {job.jobType}
        </span>
      </div>

      <h3>{job.title}</h3>

      <p className="company-name">
        {job.company}
      </p>

      <div className="job-details">
        <span>📍 {job.location}</span>

        <span>
          💰 ₹{job.salaryMin?.toLocaleString("en-IN")} - ₹
          {job.salaryMax?.toLocaleString("en-IN")}
        </span>
      </div>

      <p className="job-description">
        {job.description}
      </p>

      <div className="job-bottom">
        <span className="category">
          {job.experience}
        </span>

        <Link to={`/jobs/${job._id}`} className="apply-btn">
        View Details
        </Link>
      </div>

      <div className="job-skills">
        {job.skills?.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default JobCard;
