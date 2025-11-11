import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const fetchUserProfile = async () => {
      try {
        const userId = sessionStorage.getItem("userId");
        if (!userId) {
          navigate("/login");
          return;
        }

        const res = await api.get(`/users/${userId}`);
        setUserProfile(res.data.user);
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [navigate]);

  if (loading) return <p className="text-center mt-5">Loading...</p>;
  if (!userProfile) return <p className="text-center mt-5">Profile not found</p>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Dashboard</h2>

      {/* Account Summary Card */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Account Information</h5>
            </div>
            <div className="card-body">
              <p><strong>Name:</strong> {userProfile.name}</p>
              <p><strong>Email:</strong> {userProfile.email}</p>
              <p><strong>Phone:</strong> {userProfile.phone}</p>
              <p><strong>Address:</strong> {userProfile.address}</p>
              
              {userProfile.accountId ? (
                <>
                  <hr />
                  <p><strong>Account Number:</strong> {userProfile.accountNumber}</p>
                  <p><strong>Account Type:</strong> {userProfile.accountType}</p>
                  <p className="fs-4">
                    <strong>Balance:</strong>{" "}
                    <span className="text-success">₹{userProfile.balance}</span>
                  </p>
                </>
              ) : (
                <p className="text-danger mt-3">No account linked</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <Link to="/transaction" className="btn btn-primary w-100 mb-3">
                💰 Transfer Money
              </Link>
              
              {userProfile.accountId && (
                <Link
                  to={`/transactions/${userProfile.accountId}`}
                  className="btn btn-info w-100 mb-3"
                >
                  📊 View Transaction History
                </Link>
              )}
              
              <Link to="/apply-loan" className="btn btn-warning w-100 mb-3">
                📄 Apply for Loan
              </Link>
              
              <Link to="/my-loans" className="btn btn-secondary w-100">
                📋 My Loan Applications
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
