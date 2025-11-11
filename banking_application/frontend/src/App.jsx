import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./landingPage/Navbar.jsx";
import Footer from "./landingPage/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Import all components
import Login from "./landingPage/login/Login.jsx";
import About from "./landingPage/about/About.jsx";
import Transaction from "./landingPage/transaction/Transaction.jsx";
import UserForm from "./landingPage/createUser/UserForm.jsx";
import NotFound from "./landingPage/NotFound.jsx";
import AccountForm from "./landingPage/createUser/AccountForm.jsx";
import Profile from "./landingPage/home/Profile.jsx";
import ShowTransaction from "./landingPage/home/ShowTransaction.jsx";
import UserDashboard from "./landingPage/user/UserDashboard.jsx";
import AdminDashboard from "./landingPage/admin/AdminDashboard.jsx";
import ManageUsers from "./landingPage/admin/ManageUsers.jsx";
import ManageLoans from "./landingPage/admin/ManageLoans.jsx";
import ApplyLoan from "./landingPage/user/ApplyLoan.jsx";
import MyLoans from "./landingPage/user/MyLoans.jsx";

function RoleBasedHome() {
  const role = localStorage.getItem("role");
  return role === "admin" ? <AdminDashboard /> : <UserDashboard />;
}

function App() {
  useEffect(() => {
    // Clear auth on fresh page load (not on navigation)
    const isPageRefresh = performance.navigation.type === 1;
    if (isPageRefresh) {
      console.log("🔄 Page refresh detected - clearing auth");
      localStorage.clear();
      window.location.href = "/login";
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <RoleBasedHome />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/transaction"
          element={
            <ProtectedRoute>
              <Transaction />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />

        <Route
          path="/apply-loan"
          element={
            <ProtectedRoute>
              <ApplyLoan />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/my-loans"
          element={
            <ProtectedRoute>
              <MyLoans />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/transactions/:accountId"
          element={
            <ProtectedRoute>
              <ShowTransaction />
            </ProtectedRoute>
          }
        />

        <Route
          path="/createUser"
          element={
            <ProtectedRoute requireAdmin={true}>
              <UserForm />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/create/accForm"
          element={
            <ProtectedRoute requireAdmin={true}>
              <AccountForm />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/manage-users"
          element={
            <ProtectedRoute requireAdmin={true}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/manage-loans"
          element={
            <ProtectedRoute requireAdmin={true}>
              <ManageLoans />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/profile/:id"
          element={
            <ProtectedRoute requireAdmin={true}>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
