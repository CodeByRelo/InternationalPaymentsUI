import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function CreateEmployee() {
  const [form, setForm] = useState({
    fullName: "",
    idNumber: "",
    accountNumber: "",
    password: ""
  });

  const [errors, setErrors] = useState({}); // 🔥 FIELD ERRORS
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // ---------------------------
  // HANDLE INPUT CHANGE
  // ---------------------------
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    // 🔥 clear field error while typing
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  // ---------------------------
  // SUBMIT FORM
  // ---------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");
    setSuccess(false);

    try {
      setLoading(true);

      await api.post("/api/users/create-employee", form);

      setMessage("Employee created successfully ✅");
      setSuccess(true);

      setForm({
        fullName: "",
        idNumber: "",
        accountNumber: "",
        password: ""
      });

    } catch (err) {
      console.error(err);

      setSuccess(false);

      // 🔥 HANDLE ASP.NET VALIDATION ERRORS
      if (err.response?.data?.errors) {
        const apiErrors = err.response.data.errors;
        const formattedErrors = {};

        Object.keys(apiErrors).forEach((key) => {
          // PascalCase → camelCase
          const camelKey = key.charAt(0).toLowerCase() + key.slice(1);
          formattedErrors[camelKey] = apiErrors[key][0];
        });

        setErrors(formattedErrors);
      } else {
        setMessage(err.response?.data || "Failed to create employee ❌");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <h2 className="fw-bold text-primary mb-4">
          Create Employee
        </h2>

        {/* GLOBAL MESSAGE */}
        {message && (
          <div className={`alert ${success ? "alert-success" : "alert-danger"}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">

          {/* FULL NAME */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
              value={form.fullName}
              onChange={handleChange}
              required
            />
            {errors.fullName && (
              <small className="text-danger">{errors.fullName}</small>
            )}
          </div>

          {/* ID NUMBER */}
          <div className="mb-3">
            <label className="form-label">ID Number</label>
            <input
              type="text"
              name="idNumber"
              className={`form-control ${errors.idNumber ? "is-invalid" : ""}`}
              value={form.idNumber}
              onChange={handleChange}
              required
            />
            {errors.idNumber && (
              <small className="text-danger">{errors.idNumber}</small>
            )}
          </div>

          {/* ACCOUNT NUMBER */}
          <div className="mb-3">
            <label className="form-label">Account Number</label>
            <input
              type="text"
              name="accountNumber"
              className={`form-control ${errors.accountNumber ? "is-invalid" : ""}`}
              value={form.accountNumber}
              onChange={(e) =>
                setForm({
                  ...form,
                  accountNumber: e.target.value.toUpperCase() // 🔒 enforce uppercase
                })
              }
              required
            />
            {errors.accountNumber && (
              <small className="text-danger">{errors.accountNumber}</small>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={form.password}
              onChange={handleChange}
              required
            />
            {errors.password && (
              <small className="text-danger">{errors.password}</small>
            )}

            <small className="text-muted">
              Must be at least 8 characters, include uppercase, lowercase and a number.
            </small>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="btn btn-primary w-100 fw-bold"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Employee"}
          </button>

        </form>
      </div>
    </>
  );
}