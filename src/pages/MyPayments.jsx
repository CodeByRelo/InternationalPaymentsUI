import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function MyPayments() {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        setLoading(true);

        const response = await api.get("/api/payments/my-payments", {});
        setPayments(response.data);

        if (response.data.length === 0) {
          setMessage("No payments found.");
        } else {
          setMessage("");
        }
      } catch (err) {
        console.error(err);
        setMessage("Failed to load payments ❌");
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <div className="card shadow-lg border-0">
          <div className="card-body">
            <h2 className="fw-bold text-primary mb-4">My Payments</h2>

            {/* ALERT MESSAGE */}
            {message && (
              <div
                className={`alert ${
                  message.includes("No") ? "alert-info" : "alert-danger"
                }`}
              >
                {message}
              </div>
            )}

            {/* LOADING */}
            {loading && (
              <div className="d-flex align-items-center">
                <div className="spinner-border text-primary me-2"></div>
                <span>Loading payments...</span>
              </div>
            )}

            {/* PAYMENTS TABLE */}
            {!loading && payments.length > 0 && (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Amount</th>
                      <th>Currency</th>
                      <th>Provider</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id}>
                        <td className="fw-semibold">
                          {payment.amount.toLocaleString()}
                        </td>
                        <td>{payment.currency}</td>
                        <td>{payment.provider}</td>
                        <td>
                          <span className={`badge ${getStatusClass(payment.status)}`}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// ---------------------------
// STATUS BADGE STYLING
// ---------------------------
function getStatusClass(status) {
  switch (status) {
    case "Pending":
      return "bg-warning text-dark";
    case "Verified":
      return "bg-info text-dark";
    case "Completed":
      return "bg-success";
    default:
      return "bg-secondary";
  }
}
