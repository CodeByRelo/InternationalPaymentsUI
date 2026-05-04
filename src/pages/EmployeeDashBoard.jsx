import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function EmployeeDashboard() {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState("pending");
  const [loading, setLoading] = useState(false);

  // -----------------------------------
  // FETCH BASED ON TAB
  // -----------------------------------
  const fetchPayments = async (selectedTab = tab) => {
    setLoading(true);

    try {
      let url = "/api/payments/pending";
      if (selectedTab === "all") url = "/api/payments/all";
      if (selectedTab === "verified") url = "/api/payments/verified";
      if (selectedTab === "completed") url = "/api/payments/completed";

      const response = await api.get(url);
      setPayments(response.data);

      if (response.data.length === 0) {
        setMessage(`No ${selectedTab} payments.`);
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

  // -----------------------------------
  // VERIFY PAYMENT
  // -----------------------------------
  const verifyPayment = async (id) => {
    setLoading(true);
    try {
      await api.post(`/api/payments/verify/${id}`);
      setMessage(`Payment ${id} verified ✅`);
      fetchPayments();
    } catch (err) {
      console.error(err);
      setMessage("Verification failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------
  // COMPLETE PAYMENT
  // -----------------------------------
  const completePayment = async (id) => {
    setLoading(true);
    try {
      await api.post(`/api/payments/complete/${id}`);
      setMessage(`Payment ${id} completed ✅`);
      fetchPayments();
    } catch (err) {
      console.error(err);
      setMessage("Completion failed ❌");
    } finally {
      setLoading(false);
    }
  };

  // -----------------------------------
  // TAB SWITCH
  // -----------------------------------
  const changeTab = (newTab) => {
    setTab(newTab);
    fetchPayments(newTab);
  };

  useEffect(() => {
    fetchPayments("pending");
  }, []);

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <h2 className="fw-bold text-primary mb-4">Employee Dashboard</h2>

        {/* STATUS MESSAGE */}
        {message && (
          <div
            className={`alert ${
              message.includes("✅") ? "alert-success" : "alert-info"
            }`}
          >
            {message}
          </div>
        )}

        {/* LOADING STATE */}
        {loading && (
          <div className="d-flex align-items-center mb-3">
            <div className="spinner-border text-primary me-2"></div>
            <span>Loading payments...</span>
          </div>
        )}

        {/* TABS */}
        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button
              className={`nav-link ${tab === "pending" ? "active" : ""}`}
              onClick={() => changeTab("pending")}
            >
              Pending
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${tab === "verified" ? "active" : ""}`}
              onClick={() => changeTab("verified")}
            >
              Verified
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${tab === "completed" ? "active" : ""}`}
              onClick={() => changeTab("completed")}
            >
              Completed
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${tab === "all" ? "active" : ""}`}
              onClick={() => changeTab("all")}
            >
              All
            </button>
          </li>
        </ul>

        {/* TABLE */}
        {payments.length > 0 && (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Amount</th>
                  <th>Currency</th>
                  <th>Provider</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td className="fw-semibold">{p.amount.toLocaleString()}</td>
                    <td>{p.currency}</td>
                    <td>{p.provider}</td>
                    <td>
                      <span className={`badge ${getStatusClass(p.status)}`}>
                        {p.status}
                      </span>
                    </td>
                    <td>
                      {p.status === "Pending" && tab === "pending" && (
                        <button
                          className="btn btn-warning btn-sm fw-bold"
                          onClick={() => verifyPayment(p.id)}
                        >
                          Verify
                        </button>
                      )}
                      {p.status === "Verified" && tab === "verified" && (
                        <button
                          className="btn btn-primary btn-sm fw-bold"
                          onClick={() => completePayment(p.id)}
                        >
                          Send to SWIFT
                        </button>
                      )}
                      {p.status === "Completed" && (
                        <span className="text-success fw-bold">Completed ✔</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

// -----------------------------------
// STATUS BADGE STYLING
// -----------------------------------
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
