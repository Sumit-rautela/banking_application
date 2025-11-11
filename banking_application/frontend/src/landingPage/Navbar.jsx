import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Re-check auth on every route change
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const role = sessionStorage.getItem("role");
    setIsLoggedIn(!!token);
    setIsAdmin(role === "admin");
    console.log("🔄 Navbar auth update:", { isLoggedIn: !!token, role });
  }, [location.pathname]);

  const handleLogout = () => {
    sessionStorage.clear();
    setIsLoggedIn(false);
    setIsAdmin(false);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-light border-bottom py-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to={isLoggedIn ? "/" : "/login"}>
          Bank Management System
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-end"
          id="navbarNav"
        >
          <ul className="navbar-nav">
            {isLoggedIn ? (
              <>
                <li className="nav-item mx-2">
                  <Link className="nav-link active" to="/">
                    {isAdmin ? "Dashboard" : "My Account"}
                  </Link>
                </li>
                
                {isAdmin ? (
                  <>
                    <li className="nav-item mx-2">
                      <Link className="nav-link active" to="/createUser">
                        Create User
                      </Link>
                    </li>
                    <li className="nav-item mx-2">
                      <Link className="nav-link active" to="/manage-users">
                        Manage Users
                      </Link>
                    </li>
                    <li className="nav-item mx-2">
                      <Link className="nav-link active" to="/manage-loans">
                        Manage Loans
                      </Link>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="nav-item mx-2">
                      <Link className="nav-link active" to="/transaction">
                        Transfer Money
                      </Link>
                    </li>
                    <li className="nav-item mx-2">
                      <Link className="nav-link active" to="/apply-loan">
                        Apply for Loan
                      </Link>
                    </li>
                    <li className="nav-item mx-2">
                      <Link className="nav-link active" to="/my-loans">
                        My Loans
                      </Link>
                    </li>
                  </>
                )}
                
                <li className="nav-item mx-2">
                  <Link className="nav-link active" to="/about">
                    About
                  </Link>
                </li>
                <li className="nav-item mx-2">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item mx-2">
                <Link className="nav-link active" to="/login">
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
