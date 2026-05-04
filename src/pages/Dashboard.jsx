import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);

  // ---------------------------
  // GET USER FROM TOKEN
  // ---------------------------
  const getUserFromToken = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));

    return {
      id: payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"],
      role: payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"],
      accountNumber: payload["AccountNumber"],
    };
  };

  // ---------------------------
  // FETCH RECENT PAYMENTS
  // ---------------------------
  const fetchPayments = async (role) => {
    try {
      setLoading(true);

      if (role === "Customer") {
        const res = await api.get("/api/payments/my-payments");
        setPayments(res.data.slice(0, 5)); // last 5
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const u = getUserFromToken();
    setUser(u);

    if (u?.role) {
      fetchPayments(u.role);
    }
  }, []);

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <h2 className="fw-bold text-primary mb-3">Dashboard</h2>

        {user && (
          <p className="lead">
            Welcome back, <span className="fw-bold">{user.accountNumber}</span> <br />
            <small className="text-muted">Role: {user.role}</small>
          </p>
        )}

        {/* ---------------- CUSTOMER DASHBOARD ---------------- */}
        {user?.role === "Customer" && (
          <>
            {/* Intro paragraph */}
            <div className="mb-4">
              <p className="text-secondary">
                This is your central hub for managing international payments. From here you can
                quickly initiate new transfers, track the status of recent transactions, and stay
                informed about your account activity. Our secure platform ensures every payment is
                processed with speed, accuracy, and transparency.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="row mb-4">
              <div className="col-md-6 mb-3">
                <Link
                  to="/create-payment"
                  className="btn btn-primary w-100 fw-bold py-3 shadow-sm"
                >
                  Create Payment
                </Link>
              </div>
              <div className="col-md-6 mb-3">
                <Link
                  to="/my-payments"
                  className="btn btn-outline-primary w-100 fw-bold py-3 shadow-sm"
                >
                  View My Payments
                </Link>
              </div>
            </div>

            {/* Recent Payments */}
            <h4 className="fw-semibold mb-3">Recent Payments</h4>
            {loading ? (
              <div className="d-flex align-items-center">
                <div className="spinner-border text-primary me-2"></div>
                <span>Loading payments...</span>
              </div>
            ) : payments.length === 0 ? (
              <div className="alert alert-info">
                No payments yet. Start by creating your first transfer.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Amount</th>
                      <th>Currency</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.slice(0, 3).map((p) => (
                      <tr key={p.id}>
                        <td className="fw-semibold">{p.amount.toLocaleString()}</td>
                        <td>{p.currency}</td>
                        <td>
                          <span className={`badge ${getStatusClass(p.status)}`}>
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ---------------- EMPLOYEE DASHBOARD SUMMARY ---------------- */}
{user?.role === "Employee" && (
  <div className="mt-4">
    <h4 className="fw-semibold mb-3">Employee Dashboard</h4>

    <p className="text-secondary">
      As an employee, you can manage system users, review customer accounts, and monitor
      payment activity across the platform. Use the tools below to maintain system control
      and ensure operational integrity.
    </p>

    {/* Employee Actions */}
    <div className="row mt-4">

      {/* Manage Users */}
      <div className="col-md-4 mb-3">
        <Link
          to="/manage-users"
          className="btn btn-primary w-100 fw-bold py-3 shadow-sm"
        >
          Manage Users
        </Link>
      </div>

      {/* Create Employee */}
      <div className="col-md-4 mb-3">
        <Link
          to="/create-employee"
          className="btn btn-success w-100 fw-bold py-3 shadow-sm"
        >
          Create Employee
        </Link>
      </div>

      {/* Employee Panel */}
      <div className="col-md-4 mb-3">
        <Link
          to="/employee"
          className="btn btn-outline-primary w-100 fw-bold py-3 shadow-sm"
        >
          Employee Panel
        </Link>
      </div>

    </div>
  </div>
)}

        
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