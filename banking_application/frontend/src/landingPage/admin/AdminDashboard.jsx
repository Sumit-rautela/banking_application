import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    pendingLoans: 0,
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const fetchDashboardData = async () => {
      try {
        // Fetch users
        const usersRes = await api.get("/users");
        const users = usersRes.data.users || [];
        
        console.log("📊 Total users:", users.length);
        
        // Count ACTIVE users with accounts (status = 'active' AND has accountId)
        const activeAccounts = users.filter(u => 
          u.accountId !== null && 
          u.accountId !== undefined && 
          u.status === 'active'
        ).length;
        
        console.log("✅ Active accounts (active status + has account):", activeAccounts);
        
        // Fetch pending loans
        let pendingLoansCount = 0;
        try {
          const loansRes = await api.get("/loans");
          const loans = loansRes.data || [];
          pendingLoansCount = loans.filter(l => l.status === 'pending').length;
        } catch (err) {
          console.log("⚠️ Could not fetch loans:", err.message);
        }
        
        setStats({
          totalUsers: users.length,
          totalAccounts: activeAccounts,
          pendingLoans: pendingLoansCount,
        });
        
        // Show last 5 users
        setRecentUsers(users.slice(0, 5));
      } catch (err) {
        console.error("❌ Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Listen for user status changes
    const handleRefresh = () => {
      console.log("🔄 User status changed, refreshing dashboard...");
      fetchedRef.current = false;
      setLoading(true);
      setTimeout(() => {
        fetchedRef.current = true;
        fetchDashboardData();
      }, 500);
    };

    window.addEventListener('userStatusChanged', handleRefresh);

    return () => {
      window.removeEventListener('userStatusChanged', handleRefresh);
    };
  }, []);

  if (loading) return <p className="text-center mt-5">Loading dashboard...</p>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm bg-primary text-white">
            <div className="card-body text-center">
              <h3>{stats.totalUsers}</h3>
              <p className="mb-0">Total Users</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm bg-success text-white">
            <div className="card-body text-center">
              <h3>{stats.totalAccounts}</h3>
              <p className="mb-0">Active Accounts</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm bg-warning text-white">
            <div className="card-body text-center">
              <h3>{stats.pendingLoans}</h3>
              <p className="mb-0">Pending Loans</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">Admin Actions</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-3 mb-2">
                  <Link to="/createUser" className="btn btn-primary w-100">
                    ➕ Create User
                  </Link>
                </div>
                <div className="col-md-3 mb-2">
                  <Link to="/manage-users" className="btn btn-info w-100">
                    👥 Manage Users
                  </Link>
                </div>
                <div className="col-md-3 mb-2">
                  <Link to="/manage-loans" className="btn btn-warning w-100">
                    📄 Manage Loans
                  </Link>
                </div>
                <div className="col-md-3 mb-2">
                  <Link to="/transaction" className="btn btn-success w-100">
                    💰 Transactions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Users Table */}
      <div className="card shadow-sm">
        <div className="card-header">
          <h5 className="mb-0">Recent Users</h5>
        </div>
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map((user) => (
                <tr key={user.userId}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${user.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>All Users →
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/profile/${user.userId}`}
                      className="btn btn-sm btn-outline-primary"                    >                      View                    </Link>                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link to="/manage-users" className="btn btn-link">
            View All Users →
          </Link>
        </div>
      </div>
    </div>
  );
}
