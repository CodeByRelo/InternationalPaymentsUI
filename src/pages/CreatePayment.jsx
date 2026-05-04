import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function CreatePayment() {
  const [form, setForm] = useState({
    amount: "",
    currency: "",
    provider: "SWIFT",
    payeeAccountNumber: "",
    swiftCode: ""
  });

  const [errors, setErrors] = useState({}); // 🔥 FIELD ERRORS
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    // 🔥 Clear field error when typing
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");
    setSuccess(false);

    try {
      setLoading(true);

      await api.post("/api/payments/create", {
        ...form,
        amount: parseFloat(form.amount)
      });

      setMessage("Payment created successfully ✅");
      setSuccess(true);

      setForm({
        amount: "",
        currency: "",
        provider: "SWIFT",
        payeeAccountNumber: "",
        swiftCode: ""
      });

    } catch (err) {
      console.error(err);

      setSuccess(false);

      // 🔥 HANDLE ASP.NET VALIDATION ERRORS
      if (err.response?.data?.errors) {
        const apiErrors = err.response.data.errors;
        const formattedErrors = {};

        Object.keys(apiErrors).forEach((key) => {
          // convert PascalCase → camelCase (VERY IMPORTANT)
          const camelKey = key.charAt(0).toLowerCase() + key.slice(1);
          formattedErrors[camelKey] = apiErrors[key][0];
        });

        setErrors(formattedErrors);
      } else {
        // fallback message
        setMessage(err.response?.data || "Payment failed ❌");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container my-5" style={{ maxWidth: "600px" }}>
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h3 className="fw-bold text-primary mb-4 text-center">
              Create Payment
            </h3>

            {/* GLOBAL MESSAGE */}
            {message && (
              <div className={`alert ${success ? "alert-success" : "alert-danger"} text-center`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              
              {/* AMOUNT */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Amount</label>
                <input
                  name="amount"
                  type="number"
                  className={`form-control ${errors.amount ? "is-invalid" : ""}`}
                  value={form.amount}
                  onChange={handleChange}
                  required
                />
                {errors.amount && <small className="text-danger">{errors.amount}</small>}
              </div>

              {/* CURRENCY */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Currency</label>
                <input
                  name="currency"
                  type="text"
                  className={`form-control ${errors.currency ? "is-invalid" : ""}`}
                  value={form.currency}
                  onChange={handleChange}
                  required
                />
                {errors.currency && <small className="text-danger">{errors.currency}</small>}
              </div>

              {/* PROVIDER */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Provider</label>
                <input
                  name="provider"
                  type="text"
                  className={`form-control ${errors.provider ? "is-invalid" : ""}`}
                  value={form.provider}
                  onChange={handleChange}
                  required
                />
                {errors.provider && <small className="text-danger">{errors.provider}</small>}
              </div>

              {/* PAYEE ACCOUNT */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Payee Account Number</label>
                <input
                  name="payeeAccountNumber"
                  type="text"
                  className={`form-control ${errors.payeeAccountNumber ? "is-invalid" : ""}`}
                  value={form.payeeAccountNumber}
                  onChange={handleChange}
                  required
                />
                {errors.payeeAccountNumber && (
                  <small className="text-danger">{errors.payeeAccountNumber}</small>
                )}
              </div>

              {/* SWIFT CODE */}
              <div className="mb-3">
                <label className="form-label fw-semibold">SWIFT Code</label>
                <input
                  name="swiftCode"
                  type="text"
                  className={`form-control ${errors.swiftCode ? "is-invalid" : ""}`}
                  value={form.swiftCode}
                  onChange={handleChange}
                  required
                />
                {errors.swiftCode && <small className="text-danger">{errors.swiftCode}</small>}
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="btn btn-success w-100 fw-bold py-2 rounded shadow-sm d-flex justify-content-center align-items-center"
                disabled={loading}
              >
                {loading && (
                  <span className="spinner-border spinner-border-sm me-2"></span>
                )}
                {loading ? "Sending..." : "Send Payment"}
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  );
}