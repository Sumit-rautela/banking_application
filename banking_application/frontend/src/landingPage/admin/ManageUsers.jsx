import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const fetchedRef = useRef(false);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.users || []);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    fetchUsers();
  }, []);

  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      console.log(`Toggling status for user ${userId} from ${currentStatus}`);
      await api.patch(`/users/${userId}/status`);
      
      // Refresh user list immediately
      setLoading(true);
      await fetchUsers();
      
      // Force dashboard to refresh too by triggering a storage event
      window.dispatchEvent(new Event('userStatusChanged'));
    } catch (err) {
      console.error("Error toggling status:", err);
      alert("Failed to update user status");
    }
  };

  const filteredUsers = users.filter((user) => {
    if (filter === "all") return true;
    if (filter === "active") return user.status === "active";
    if (filter === "inactive") return user.status === "inactive";
    if (filter === "admin") return user.role === "admin";
    if (filter === "user") return user.role === "user";
    return true;
  });

  if (loading) return <p className="text-center mt-5">Loading users...</p>;

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Manage Users</h2>
        <Link to="/createUser" className="btn btn-primary">
          ➕ Create New User
        </Link>
      </div>

      {/* Filter Buttons */}
      <div className="btn-group mb-3" role="group">
        <button
          className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilter("all")}
        >
          All ({users.length})
        </button>
        <button
          className={`btn ${filter === "active" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={`btn ${filter === "inactive" ? "btn-secondary" : "btn-outline-secondary"}`}
          onClick={() => setFilter("inactive")}
        >
          Inactive
        </button>
        <button
          className={`btn ${filter === "admin" ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => setFilter("admin")}
        >
          Admins
        </button>
        <button
          className={`btn ${filter === "user" ? "btn-info" : "btn-outline-info"}`}
          onClick={() => setFilter("user")}
        >
          Users
        </button>
      </div>

      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user, index) => (
            <tr key={user.userId}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                <span className={`badge ${user.role === "admin" ? "bg-danger" : "bg-primary"}`}>
                  {user.role}
                </span>
              </td>
              <td>
                <span className={`badge ${user.status === "active" ? "bg-success" : "bg-secondary"}`}>
                  {user.status}
                </span>
              </td>
              <td>
                <Link to={`/profile/${user.userId}`} className="btn btn-info btn-sm me-2">
                  View Profile
                </Link>
                <button
                  className={`btn btn-sm ${user.status === 'active' ? 'btn-warning' : 'btn-success'}`}
                  onClick={() => handleToggleStatus(user.userId, user.status)}
                  title={user.status === 'active' ? 'Suspend User' : 'Activate User'}
                >
                  {user.status === 'active' ? '🔒 Suspend' : '✅ Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
