
import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, usersResponse] = await Promise.all([
          API.get("/admin/stats"),
          API.get("/admin/users"),
        ]);

        setStats(statsResponse.data.stats);
        setUsers(usersResponse.data.users);
      } catch (error) {
        const message =
          error.response?.data?.message ||
          "Failed to load dashboard data";

        setError(message);
        setUsersError(message);
      } finally {
        setLoading(false);
        setUsersLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <h2>Loading admin dashboard...</h2>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const cards = [
    { title: "Total Users", value: stats.totalUsers },
    { title: "Candidates", value: stats.totalCandidates },
    { title: "Recruiters", value: stats.totalRecruiters },
    { title: "Total Jobs", value: stats.totalJobs },
    { title: "Applications", value: stats.totalApplications },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole =
      roleFilter === "all" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome to Hirely Admin Panel.</p>
        </div>

        <span className="admin-badge">Administrator</span>
      </header>

      {/* Statistics */}
      <section className="admin-stats-grid">
        {cards.map((card) => (
          <div className="admin-stat-card" key={card.title}>
            <p>{card.title}</p>
            <h2>{card.value}</h2>
          </div>
        ))}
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

        {/* Search and Role Filter */}
        <div className="admin-user-controls">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            <option value="candidate">Candidates</option>
            <option value="recruiter">Recruiters</option>
            <option value="admin">Admins</option>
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
          <div className="admin-table-wrapper">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Action</th>
                </tr>
              </thead>

             <tbody>
  {filteredUsers.map((user) => (
    <tr key={user._id}>
      <td>{user.name}</td>

      <td>{user.email}</td>

      <td>
        <span className={`user-role ${user.role}`}>
          {user.role}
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
            </td>
            </tr>
           ))}
           </tbody>
            </table>
          </div>
        )}
      </section>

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
          <strong>Joined:</strong>{" "}
          {new Date(selectedUser.createdAt).toLocaleDateString("en-IN")}
        </p>

        <p>
          <strong>User ID:</strong> {selectedUser._id}
        </p>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default AdminDashboard;
