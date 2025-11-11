import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

export default function ShowTransaction() {
  const { accountId } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!accountId) return;

    const fetchTransactions = async () => {
      try {
        const res = await api.get(`/transactions/${accountId}`);
        setTransactions(res.data || []);
      } catch (err) {
        console.error("Error fetching transactions:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [accountId]);

  if (loading) return <p className="text-center mt-5">Loading transactions...</p>;

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Transaction History</h2>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Type</th>
            <th>Amount</th>
            <th>From Account</th>
            <th>To Account</th>
            <th>Description</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                No transactions found.
              </td>
            </tr>
          ) : (
            transactions.map((tx, index) => (
              <tr key={tx.transactionId}>
                <td>{index + 1}</td>
                <td>
                  <span className={`badge ${
                    tx.type === 'deposit' ? 'bg-success' :
                    tx.type === 'withdrawal' ? 'bg-danger' : 'bg-primary'
                  }`}>
                    {tx.type}
                  </span>
                </td>
                <td>₹{parseFloat(tx.amount).toFixed(2)}</td>
                <td>{tx.fromAccountNumber || "-"}</td>
                <td>{tx.toAccountNumber || "-"}</td>
                <td>{tx.description || "-"}</td>
                <td>{new Date(tx.createdAt).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
