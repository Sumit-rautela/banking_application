import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function ShowUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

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

    fetchUsers();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading users...</p>;

  return (
    <div className="container mt-5" style={{ textAlign: "center" }}>
      <div className="mb-5">
        <h2>Users Table</h2>
      </div>

      <table className="table table-striped table-hover p-5">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Account</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.userId}>
              <th>{index + 1}</th>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                  {user.role}
                </span>
              </td>
              <td>
                <span className={`badge ${user.status === 'inactive' ? 'bg-secondary' : 'bg-success'}`}>
                  {user.status}
                </span>
              </td>
              <td>
                {user.accountId ? (
                  <span className="text-success">✓ {user.accountNumber}</span>
                ) : (
                  <span className="text-muted">No Account</span>
                )}
              </td>
              <td>
                <Link to={`/profile/${user.userId}`}>
                  <button className="btn btn-info btn-sm">View Profile</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
