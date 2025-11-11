import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function LoginForm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrMsg("");

    console.log("🔐 Attempting login with:", { email, passwordLength: password.length });

    try {
      const res = await api.post("/auth/login", {
        username: email,
        password,
      });

      console.log("✅ Login successful:", res.data);

      // Use sessionStorage instead of localStorage
      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("role", res.data.role);
      sessionStorage.setItem("userId", res.data.userId);

      console.log("💾 Saved to sessionStorage");

      // Redirect
      window.location.href = "/";
      
    } catch (err) {
      console.error("❌ Login error:", err);
      console.error("Error response:", err.response);

      if (err.code === "ERR_NETWORK") {
        setErrMsg("Unable to connect to server. Please check if the backend is running.");
        return;
      }

      const status = err.response?.status;
      const serverMessage = err.response?.data?.message;

      console.log("Status:", status, "Message:", serverMessage);

      if (status === 401) {
        setErrMsg("❌ Invalid email or password. Please check your credentials.");
      } else if (status === 403) {
        setErrMsg("⚠️ Your account is inactive. Please contact an administrator.");
      } else if (status === 400) {
        if (err.response?.data?.errors?.length) {
          const errors = err.response.data.errors.map((e) => e.msg).join(", ");
          setErrMsg(`❌ ${errors}`);
        } else {
          setErrMsg(`❌ ${serverMessage || "Invalid login credentials."}`);
        }
      } else {
        setErrMsg(serverMessage || "⚠️ Login failed. Please try again.");
      }
    }
  };

  return (
    <div
      className="container card p-5 mt-3 mb-5"
      style={{ border: "1px solid black", maxWidth: "400px" }}
    >
      <div className="mb-3">
        <h3>Login Page</h3>
        <p className="text-muted small">Please sign in to continue</p>
      </div>
      {errMsg && (
        <div className="alert alert-danger py-2" role="alert">
          {errMsg}
        </div>
      )}
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-12">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
          />
        </div>

        <div className="col-md-12">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              id="password"
              value={password}
              minLength={6}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <i className="bi bi-eye-slash">👁️</i>
              ) : (
                <i className="bi bi-eye">👁️‍🗨️</i>
              )}
            </button>
          </div>
        </div>

        <div className="col-12 mt-3">
          <button type="submit" className="btn btn-primary mt-3 w-100">
            Log in
          </button>
        </div>
      </form>
      <div className="mt-3 text-center">
        <small className="text-muted">
          Don't have an account? Contact your administrator.
        </small>
      </div>
    </div>
  );
}
