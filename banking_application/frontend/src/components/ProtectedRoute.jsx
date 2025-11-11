import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, requireAdmin = false }) {
  const location = useLocation();
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  console.log("🔒 ProtectedRoute check:", { 
    path: location.pathname,
    hasToken: !!token, 
    role, 
    requireAdmin 
  });

  if (!token) {
    console.log("❌ No token - redirecting to login");
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && role !== "admin") {
    console.log("❌ Not admin - user has role:", role);
    return <Navigate to="/" replace />;
  }

  console.log("✅ Auth check passed for:", location.pathname);
  return children;
}
