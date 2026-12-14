
function JobCard({ job }) {
  return (
    <div className="job-card">
      <div className="job-top">
        <div className="company-logo">
          {job.company.charAt(0)}
        </div>

        <span className="job-type">{job.type}</span>
      </div>

      <h3>{job.title}</h3>
      <p className="company-name">{job.company}</p>

      <div className="job-details">
        <span>📍 {job.location}</span>
        <span>💰 {job.salary}</span>
      </div>

      <p className="job-description">
        {job.description}
      </p>

      <div className="job-bottom">
        <span className="category">{job.category}</span>
        <button className="apply-btn">View Details</button>
      </div>
    </div>
  );
}

export default JobCard;
