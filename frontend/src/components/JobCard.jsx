
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  MapPin,
  IndianRupee,
  ArrowUpRight,
} from "lucide-react";

function JobCard({ job }) {
  const formatSalary = (salary) => {
    if (salary === null || salary === undefined || salary === "") {
      return null;
    }

    return Number(salary).toLocaleString("en-IN");
  };

  const salaryMin = formatSalary(job.salaryMin);
  const salaryMax = formatSalary(job.salaryMax);

  return (
    <article className="hirely-job-card">
      <div className="hirely-job-card-top">
        <div className="hirely-company-logo">
          {job.company?.trim()?.charAt(0).toUpperCase() || "H"}
        </div>

        {job.jobType && (
          <span className="hirely-job-type">{job.jobType}</span>
        )}
      </div>

      <div className="hirely-job-card-content">
        <h3>{job.title || "Untitled position"}</h3>

        <p className="hirely-company-name">
          {job.company || "Company not specified"}
        </p>

        <div className="hirely-job-meta">
          {job.location && (
            <span>
              <MapPin size={15} />
              {job.location}
            </span>
          )}

          {job.experience && (
            <span>
              <BriefcaseBusiness size={15} />
              {job.experience}
            </span>
          )}
        </div>

        {(salaryMin || salaryMax) && (
          <div className="hirely-job-salary">
            <IndianRupee size={16} />

            <span>
              {salaryMin && salaryMax
                ? `${salaryMin} – ${salaryMax}`
                : salaryMin || salaryMax}
            </span>
          </div>
        )}

        <p className="hirely-job-description">
          {job.description || "No description available."}
        </p>

        {job.skills?.length > 0 && (
          <div className="hirely-job-skills">
            {job.skills.slice(0, 4).map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))}

            {job.skills.length > 4 && (
              <span>+{job.skills.length - 4} more</span>
            )}
          </div>
        )}
      </div>

      <div className="hirely-job-card-bottom">
        <span className="hirely-job-category">
          {job.category || "Job opportunity"}
        </span>

        <Link
          to={`/jobs/${job._id}`}
          className="hirely-job-view-btn"
        >
          View Details
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default JobCard;
