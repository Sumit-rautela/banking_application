import { useEffect, useState, useRef } from "react";
import api from "../../services/api";

export default function ManageLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("pending");
  const fetchedRef = useRef(false);

  const fetchLoans = async () => {
    try {
      const res = await api.get("/loans");
      setLoans(res.data || []);
    } catch (err) {
      console.error("Error fetching loans:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    fetchLoans();
  }, []);

  const handleApprove = async (loanId) => {
    try {
      await api.patch(`/loans/${loanId}/approve`);
      fetchLoans();
    } catch (err) {
      console.error("Error approving loan:", err);
    }
  };

  const handleReject = async (loanId) => {
    try {
      await api.patch(`/loans/${loanId}/reject`);
      fetchLoans();
    } catch (err) {
      console.error("Error rejecting loan:", err);
    }
  };

  const filteredLoans = loans.filter((loan) =>
    filter === "all" ? true : loan.status === filter
  );

  if (loading) return <p className="text-center mt-5">Loading loans...</p>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Manage Loan Applications</h2>

      <div className="btn-group mb-3">
        <button
          className={`btn ${filter === "pending" ? "btn-warning" : "btn-outline-warning"}`}
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
        <button
          className={`btn ${filter === "approved" ? "btn-success" : "btn-outline-success"}`}
          onClick={() => setFilter("approved")}
        >
          Approved
        </button>
        <button
          className={`btn ${filter === "rejected" ? "btn-danger" : "btn-outline-danger"}`}
          onClick={() => setFilter("rejected")}
        >
          Rejected
        </button>
        <button
          className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Applicant</th>
            <th>Amount</th>
            <th>Purpose</th>
            <th>Tenure</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredLoans.map((loan) => (
            <tr key={loan.loanId}>
              <td>{loan.userName}</td>
              <td>₹{loan.amount}</td>
              <td>{loan.purpose}</td>
              <td>{loan.tenure} months</td>
              <td>
                <span
                  className={`badge ${
                    loan.status === "approved"
                      ? "bg-success"
                      : loan.status === "rejected"
                      ? "bg-danger"
                      : "bg-warning"
                  }`}
                >
                  {loan.status}
                </span>
              </td>
              <td>
                {loan.status === "pending" && (
                  <>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleApprove(loan.loanId)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleReject(loan.loanId)}
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
