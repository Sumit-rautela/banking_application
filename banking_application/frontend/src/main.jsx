import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Navbar from "./landingPage/Navbar.jsx";
import Footer from "./landingPage/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import About from "./landingPage/about/About.jsx";
import Transaction from "./landingPage/transaction/Transaction.jsx";
import Login from "./landingPage/login/Login.jsx";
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
  const role = sessionStorage.getItem("role");
  return role === "admin" ? <AdminDashboard /> : <UserDashboard />;
}

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes - all users */}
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

        {/* User-only routes */}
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

        {/* Admin-only routes */}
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

        {/* Catch all - 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
