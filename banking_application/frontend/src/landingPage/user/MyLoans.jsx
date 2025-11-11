import { useEffect, useState, useRef } from "react";
import api from "../../services/api";

export default function MyLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;

    const fetchLoans = async () => {
      try {
        const userId = sessionStorage.getItem("userId");
        const res = await api.get(`/loans/user/${userId}`);
        setLoans(res.data || []);
      } catch (err) {
        console.error("Error fetching loans:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLoans();
  }, []);

  if (loading) return <p className="text-center mt-5">Loading loans...</p>;

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Loan Applications</h2>

      {loans.length === 0 ? (
        <div className="alert alert-info">
          No loan applications found. <a href="/apply-loan">Apply for a loan</a>
        </div>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Loan ID</th>
              <th>Amount</th>
              <th>Purpose</th>
              <th>Tenure</th>
              <th>Status</th>
              <th>Applied On</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan) => (
              <tr key={loan.loanId}>
                <td>{loan.loanId.substring(0, 8)}...</td>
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
                <td>{new Date(loan.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
