import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function UserForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    address: "",
    phone: "",
  });
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    // force phone to digits only
    if (id === "phone") {
      const digits = value.replace(/\D/g, "");
      setFormData((p) => ({ ...p, phone: digits }));
      return;
    }
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const phoneRe = /^\d{10,15}$/;
    if (!phoneRe.test(formData.phone)) {
      setError("Phone number must be 10–15 digits.");
      return;
    }
    if (!["admin", "user"].includes(formData.role)) {
      setError("Please select a valid role.");
      return;
    }

    try {
      console.log("Creating user with data:", formData);
      console.log("Auth token exists:", !!sessionStorage.getItem("token"));
      
      const res = await api.post("/users", formData);
      console.log("✅ User created successfully:", res.data);

      const { userId, name } = res.data;
      navigate("/create/accForm", { state: { userId, name } });
    } catch (err) {
      console.error("❌ Error creating user:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      
      if (err.code === "ERR_NETWORK") {
        setError("Network error: Cannot reach backend server.");
      } else if (err.response?.status === 401) {
        setError("Authentication required. Please login again.");
        setTimeout(() => navigate("/login"), 2000);
      } else if (err.response?.status === 403) {
        setError("Permission denied. Only admins can create users.");
      } else if (err.response?.data?.errors) {
        const errors = err.response.data.errors.map(e => e.msg).join(", ");
        setError(errors);
      } else {
        setError(err.response?.data?.message || "Error creating user. Please try again.");
      }
    }
  };

  return (
    <div className="container-fluid mt-4" style={{ textAlign: "center" }}>
      <h2>Create User Form</h2>

      {error && (
        <div className="alert alert-danger col-8 mx-auto mt-3" role="alert">
          {error}
        </div>
      )}

      <div className="container col-8 mt-5 card">
        <form className="row g-3 p-5" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label htmlFor="name" className="form-label">
              FullName
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6} // <-- enforce min length
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="role" className="form-label">
              Role
            </label>
            <select
              className="form-control"
              id="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">--Select Role--</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </div>

          <div className="col-12">
            <label htmlFor="address" className="form-label">
              Address
            </label>
            <input
              type="text"
              className="form-control"
              id="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label htmlFor="phone" className="form-label">
              Phone Number
            </label>
            <input
              type="tel"
              className="form-control"
              id="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              inputMode="numeric"
              pattern="\d{10,15}" // <-- hint for browsers
              placeholder="Enter 10–15 digit phone"
            />
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-success w-100">
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
