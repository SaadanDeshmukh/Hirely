function JobCardSkeleton() {
  return (
    <div className="hirely-job-card skeleton-card">
      <div className="skeleton skeleton-logo"></div>

      <div className="skeleton-content">
        <div className="skeleton skeleton-title"></div>
        <div className="skeleton skeleton-company"></div>
        <div className="skeleton skeleton-meta"></div>
        <div className="skeleton skeleton-description"></div>
        <div className="skeleton skeleton-description short"></div>
        <div className="skeleton skeleton-button"></div>
      </div>
    </div>
  );
}

export default JobCardSkeleton;