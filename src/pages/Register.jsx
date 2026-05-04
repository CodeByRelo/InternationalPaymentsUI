import { useState } from "react";
import api from "../api/axios";
import { FaUser, FaIdCard, FaLock, FaCreditCard } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    idNumber: "",
    accountNumber: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    // clear field error on change
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");

    try {
      setLoading(true);

      const res = await api.post("/api/auth/register", form);

      // auto login
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      setMessage("Registration successful ✅ Redirecting...");
      setSuccess(true);

      setForm({
        fullName: "",
        idNumber: "",
        accountNumber: "",
        password: ""
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (err) {
      console.log(err);

      setSuccess(false);

      const newErrors = {};

      // ✅ HANDLE ASP.NET VALIDATION ERRORS
      if (err.response?.data?.errors) {
        const serverErrors = err.response.data.errors;

        if (serverErrors.FullName) {
          newErrors.fullName = serverErrors.FullName.join(", ");
        }

        if (serverErrors.IdNumber) {
          newErrors.idNumber = serverErrors.IdNumber.join(", ");
        }

        if (serverErrors.AccountNumber) {
          newErrors.accountNumber = serverErrors.AccountNumber.join(", ");
        }

        if (serverErrors.Password) {
          newErrors.password = serverErrors.Password.join(", ");
        }
      } 
      // ✅ HANDLE NON-VALIDATION ERRORS
      else {
        setMessage(err.response?.data || "Registration failed ❌");
      }

      setErrors(newErrors);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg border-0 p-4" style={{ width: "450px", borderRadius: "12px" }}>
        <h2 className="text-center mb-4 fw-bold text-primary">
          Create Account
        </h2>

        {/* GLOBAL ALERT */}
        {message && (
          <div className={`alert ${success ? "alert-success" : "alert-danger"} text-center`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* FULL NAME */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <div className="input-group">
              <span className="input-group-text bg-light"><FaUser /></span>
              <input
                name="fullName"
                className={`form-control ${errors.fullName ? "is-invalid" : ""}`}
                value={form.fullName}
                onChange={handleChange}
                required
              />
            </div>
            {errors.fullName && <small className="text-danger">{errors.fullName}</small>}
          </div>

          {/* ID */}
          <div className="mb-3">
            <label className="form-label fw-semibold">ID Number</label>
            <div className="input-group">
              <span className="input-group-text bg-light"><FaIdCard /></span>
              <input
                name="idNumber"
                className={`form-control ${errors.idNumber ? "is-invalid" : ""}`}
                value={form.idNumber}
                onChange={handleChange}
                required
              />
            </div>
            {errors.idNumber && <small className="text-danger">{errors.idNumber}</small>}
          </div>

          {/* ACCOUNT */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Account Number</label>
            <div className="input-group">
              <span className="input-group-text bg-light"><FaCreditCard /></span>
              <input
                name="accountNumber"
                className={`form-control ${errors.accountNumber ? "is-invalid" : ""}`}
                value={form.accountNumber}
                onChange={(e) =>
                  setForm({
                    ...form,
                    accountNumber: e.target.value.toUpperCase()
                  })
                }
                required
              />
            </div>
            {errors.accountNumber && <small className="text-danger">{errors.accountNumber}</small>}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-light"><FaLock /></span>
              <input
                type="password"
                name="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            {errors.password && <small className="text-danger">{errors.password}</small>}

            <small className="text-muted">
              Must be at least 8 characters, include uppercase, lowercase and a number.
            </small>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 fw-bold py-2"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="text-center mt-3">
          <button
            className="btn btn-link text-decoration-none"
            onClick={() => navigate("/login")}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}