import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function ApplyLoan() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    amount: "",
    purpose: "",
    tenure: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const userId = sessionStorage.getItem("userId");
      const res = await api.post("/loans", {
        ...formData,
        userId,
        amount: parseFloat(formData.amount),
        tenure: parseInt(formData.tenure),
      });

      setSuccess("Loan application submitted successfully!");
      setTimeout(() => navigate("/my-loans"), 2000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error submitting loan application");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Apply for Loan</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="amount" className="form-label">
                Loan Amount (₹)
              </label>
              <input
                type="number"
                className="form-control"
                id="amount"
                value={formData.amount}
                onChange={handleChange}
                required
                min="1000"
                max="10000000"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="purpose" className="form-label">
                Loan Purpose
              </label>
              <select
                className="form-control"
                id="purpose"
                value={formData.purpose}
                onChange={handleChange}
                required
              >
                <option value="">--Select Purpose--</option>
                <option value="home">Home Loan</option>
                <option value="education">Education Loan</option>
                <option value="personal">Personal Loan</option>
                <option value="business">Business Loan</option>
                <option value="vehicle">Vehicle Loan</option>
              </select>
            </div>

            <div className="mb-3">
              <label htmlFor="tenure" className="form-label">
                Tenure (months)
              </label>
              <select
                className="form-control"
                id="tenure"
                value={formData.tenure}
                onChange={handleChange}
                required
              >
                <option value="">--Select Tenure--</option>
                <option value="12">12 months</option>
                <option value="24">24 months</option>
                <option value="36">36 months</option>
                <option value="60">60 months</option>
                <option value="120">120 months</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
