
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import AnimatedNumber from "../components/AnimatedNumber";
import DecodeText from "../components/DecodeText";


function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [activitiesLoading, setActivitiesLoading] = useState(true);
  const [activitiesError, setActivitiesError] = useState("");
  const [activityFilter, setActivityFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [updatingUserId, setUpdatingUserId] = useState(null);
  const [actionMessage, setActionMessage] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
   const usersPerPage = 10;
   const [activityPage, setActivityPage] = useState(1);
   const activitiesPerPage = 5;
   

   const fetchActivities = async () => {
  try {
    setActivitiesLoading(true);
    setActivitiesError("");

    const response = await API.get("/admin/activities");
    setActivities(response.data.activities || []);
  } catch (error) {
    setActivitiesError(
      error.response?.data?.message ||
        "Failed to load admin activities"
    );
  } finally {
    setActivitiesLoading(false);
  }
};

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, usersResponse, activitiesResponse] = await Promise.all([
          API.get("/admin/stats"),
          API.get("/admin/users"),
          API.get("/admin/activities"),
        ]);

        setStats(statsResponse.data.stats);
        setUsers(usersResponse.data.users);
        setActivities(activitiesResponse.data.activities);
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Failed to load dashboard data";

        setError(message);
        setUsersError(message);
        setActivitiesError(message);
      } finally {
        setLoading(false);
        setUsersLoading(false);
        setActivitiesLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleUserStatus = async (user) => {
    const newStatus = user.isActive === false;
    const action = newStatus ? "unblock" : "block";
    

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.name}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingUserId(user._id);
      setActionMessage("");

      const response = await API.patch(
        `/admin/users/${user._id}/status`,
        { isActive: newStatus }
      );

      setUsers((prevUsers) =>
        prevUsers.map((item) =>
          item._id === user._id
            ? { ...item, isActive: newStatus }
            : item
        )
      );

      setCurrentPage(1);

      if (selectedUser?._id === user._id) {
        setSelectedUser((prev) => ({
          ...prev,
          isActive: newStatus,
        }));
      }

      setActionMessage(response.data.message);
      fetchActivities();
      setTimeout(() => {
       setActionMessage("");
          }, 3000);
    } catch (error) {
      setActionMessage(
        error.response?.data?.message ||
          "Failed to update user status"
      );

       setTimeout(() => {
       setActionMessage("");
           }, 3000);
    } finally {
      setUpdatingUserId(null);
    }
  };

   
const filteredUsers = users.filter((user) => {
  const matchesSearch =
  (user.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
  (user.email || "").toLowerCase().includes(searchTerm.toLowerCase());
  
  const matchesRole =
    roleFilter === "all" || user.role === roleFilter;

  const matchesStatus =
    statusFilter === "all" ||
    (statusFilter === "active" && user.isActive !== false) ||
    (statusFilter === "blocked" && user.isActive === false);

  return matchesSearch && matchesRole && matchesStatus;
});

// Pagination logic - outside filter
const totalPages = Math.max(
  1,
  Math.ceil(filteredUsers.length / usersPerPage)
);

const startIndex = (currentPage - 1) * usersPerPage;

const paginatedUsers = filteredUsers.slice(
  startIndex,
  startIndex + usersPerPage
);

// Keep current page valid after filtering
useEffect(() => {
  const lastPage = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage)
  );

  if (currentPage > lastPage) {
    setCurrentPage(lastPage);
  }
}, [filteredUsers.length, currentPage]);

if (loading) {
    return <h2>Loading admin dashboard...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

   const cards = [
  { title: "Candidates", value: <AnimatedNumber value={stats.totalCandidates} /> },
  { title: "Recruiters", value: <AnimatedNumber value={stats.totalRecruiters} /> },
  { title: "Total Jobs", value: <AnimatedNumber value={stats.totalJobs} /> },
  { title: "Open Jobs", value: <AnimatedNumber value={stats.totalOpenJobs} /> },
  { title: "Closed Jobs", value: <AnimatedNumber value={stats.totalClosedJobs} /> },
  { title: "Applications", value: <AnimatedNumber value={stats.totalApplications} /> },
];

const jobStatusData = [
  { label: "Open Jobs", count: stats.totalOpenJobs || 0 },
  { label: "Closed Jobs", count: stats.totalClosedJobs || 0 },
];

const applicationStatusData = [
  { label: "Pending", count: stats.applicationStatusCounts?.Pending || 0 },
  { label: "Reviewed", count: stats.applicationStatusCounts?.Reviewed || 0 },
  { label: "Shortlisted", count: stats.applicationStatusCounts?.Shortlisted || 0 },
  { label: "Rejected", count: stats.applicationStatusCounts?.Rejected || 0 },
  { label: "Accepted", count: stats.applicationStatusCounts?.Accepted || 0 },
];

const filteredActivities =
  activityFilter === "all"
    ? activities
    : activities.filter(
        (activity) => activity.action === activityFilter
      );

const totalActivityPages = Math.max(
  1,
  Math.ceil(filteredActivities.length / activitiesPerPage)
);

const activityStartIndex = (activityPage - 1) * activitiesPerPage;

const paginatedActivities = filteredActivities.slice(
  activityStartIndex,
  activityStartIndex + activitiesPerPage
);


  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div>
         <h1> <DecodeText text="Admin Dashboard" duration={1200} /> </h1>
          <p>Welcome to Hirely Admin Panel.</p>
        </div>
        <Link to="/admin/jobs">Manage Jobs</Link>

        <span className="admin-badge">Administrator</span>
      </header>

      {/* Analytics */}
<section className="admin-analytics-grid">

  {/* Job Status Analytics */}
  <div className="admin-analytics-card">
    <div className="admin-analytics-header">
      <h2>Job Overview</h2>
      <span>{stats.totalJobs} Total Jobs</span>
    </div>

    {jobStatusData.map((item) => (
      <div className="analytics-bar-item" key={item.label}>
        <div className="analytics-bar-info">
          <span>{item.label}</span>
          <strong>{item.count}</strong>
        </div>

        <div className="analytics-bar-track">
          <div
            className={`analytics-bar-fill ${
              item.label === "Open Jobs" ? "open-bar" : "closed-bar"
            }`}
            style={{
              width: `${
                stats.totalJobs > 0
                  ? (item.count / stats.totalJobs) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>
    ))}
  </div>

  {/* Application Status Analytics */}
  <div className="admin-analytics-card">
    <div className="admin-analytics-header">
      <h2>Application Overview</h2>
      <span>{stats.totalApplications} Total</span>
    </div>

    {applicationStatusData.map((item) => (
      <div className="analytics-bar-item" key={item.label}>
        <div className="analytics-bar-info">
          <span>{item.label}</span>
          <strong>{item.count}</strong>
        </div>

        <div className="analytics-bar-track">
          <div
            className={`analytics-bar-fill application-${item.label.toLowerCase()}`}
            style={{
              width: `${
                stats.totalApplications > 0
                  ? (item.count / stats.totalApplications) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>
    ))}
  </div>

</section>

  {/* Recent Admin Activity */}
  <section className="admin-activity-section">
  <div className="admin-section-header">
    <div>
      <h2>Recent Admin Activity</h2>
      <p>Track important actions performed by administrators.</p>
    </div>

    <div className="admin-activity-controls">
  <select
    value={activityFilter}
    onChange={(e) => {
  setActivityFilter(e.target.value);
  setActivityPage(1);
}}
  >
    <option value="all">All Activities</option>
    <option value="USER_BLOCKED">User Blocked</option>
    <option value="USER_UNBLOCKED">User Unblocked</option>
    <option value="JOB_CLOSED">Job Closed</option>
    <option value="JOB_REOPENED">Job Reopened</option>
    <option value="JOB_DELETED">Job Deleted</option>
  </select>

  <button
    className="admin-view-btn"
    onClick={fetchActivities}
    disabled={activitiesLoading}
  >
    {activitiesLoading ? "Refreshing..." : "Refresh"}
  </button>
</div>
  </div>

  {activitiesLoading ? (
    <p>Loading activities...</p>
  ) : activitiesError ? (
    <p>{activitiesError}</p>
  ) : filteredActivities.length === 0 ? (
    <p>No admin activities recorded yet.</p>
  ) : (
    <div className="admin-activity-list">
      {paginatedActivities.map((activity) => (
        <div className="admin-activity-item" key={activity._id}>
          <div className="admin-activity-details">
            <span
              className={`activity-badge ${activity.action.toLowerCase()}`}
            >
              {activity.action.replaceAll("_", " ")}
            </span>

            <h3>{activity.description}</h3>

            <p>
              Admin: {activity.admin?.name || "Unknown"}
            </p>
          </div>

          <span className="admin-activity-date">
            {new Date(activity.createdAt).toLocaleString("en-IN")}
          </span>
        </div>
      ))}
    </div>
  )}
       </section>

      {/* User Management */}
      <section className="admin-users-section">
        <div className="admin-section-header">
          <div>
            <h2>User Management</h2>
            <p>View all registered Hirely users.</p>
          </div>

          <span>Total: {users.length}</span>
        </div>

        {actionMessage && (
         <p className="admin-action-message">{actionMessage}</p>
        )}

        {/* Search and Role Filter */}
        <div className="admin-user-controls">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => {setSearchTerm(e.target.value); setCurrentPage(1);}}
          />

          <select
            value={roleFilter}
            onChange={(e) => {setRoleFilter(e.target.value); setCurrentPage(1);}}
          >
            <option value="all">All Roles</option>
            <option value="candidate">Candidates</option>
            <option value="recruiter">Recruiters</option>
            <option value="admin">Admins</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {setStatusFilter(e.target.value); setCurrentPage(1);}}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>

        </div>

        {/* Users Table */}
        
{usersLoading ? (
  <p>Loading users...</p>
) : usersError ? (
  <p>{usersError}</p>
) : filteredUsers.length === 0 ? (
  <p>No matching users found.</p>
) : (
  <>
    <div className="admin-table-wrapper">
      <table className="admin-users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {paginatedUsers.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <span className={`user-role ${user.role}`}>
                  {user.role}
                </span>
              </td>

              <td>
                <span
                  className={`user-status ${
                    user.isActive === false ? "blocked" : "active"
                  }`}
                >
                  {user.isActive === false ? "Blocked" : "Active"}
                </span>
              </td>

              <td>
                {new Date(user.createdAt).toLocaleDateString("en-IN")}
              </td>

              <td>
                <button
                  className="admin-view-btn"
                  onClick={() => setSelectedUser(user)}
                >
                  View Details
                </button>

                {user.role !== "admin" && (
                  <button
                    className="admin-status-btn"
                    disabled={updatingUserId === user._id}
                    onClick={() => handleUserStatus(user)}
                  >
                    {updatingUserId === user._id
                      ? "Updating..."
                      : user.isActive === false
                      ? "Unblock"
                      : "Block"}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="admin-pagination">
      <p>
        Showing {startIndex + 1}–
        {Math.min(startIndex + usersPerPage, filteredUsers.length)}
        {" "}of {filteredUsers.length} users
      </p>

      <div>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage >= totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  </>
)}


      </section>

      {/* User Details Modal */}
      {selectedUser && (
        <div
          className="admin-modal-overlay"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="admin-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-modal-header">
              <h2>User Details</h2>

              <button
                className="admin-modal-close"
                onClick={() => setSelectedUser(null)}
              >
                &times;
              </button>
            </div>

            <div className="admin-modal-body">
              <p>
                <strong>Name:</strong> {selectedUser.name}
              </p>

              <p>
                <strong>Email:</strong> {selectedUser.email}
              </p>

              <p>
                <strong>Role:</strong> {selectedUser.role}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedUser.isActive === false ? "Blocked" : "Active"}
              </p>

              <p>
                <strong>Joined:</strong>{" "}
                {new Date(selectedUser.createdAt).toLocaleDateString("en-IN")}
              </p>

             
              <p> <strong>User ID:</strong> {selectedUser._id}  </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
