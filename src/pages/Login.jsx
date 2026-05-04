import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

export default function Login() {
  const [form, setForm] = useState({
    accountNumber: "",
    password: ""
  });

  const [errors, setErrors] = useState({}); // 🔥 FIELD ERRORS
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // ---------------------------
  // HANDLE INPUT CHANGE
  // ---------------------------
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    // clear field error while typing
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  // ---------------------------
  // HANDLE LOGIN
  // ---------------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    setErrors({});
    setMessage("");

    try {
      setLoading(true);

      const response = await api.post("/api/auth/login", {
        accountNumber: form.accountNumber,
        password: form.password,
      });

      const token = response?.data?.token;

      if (!token) {
        setMessage("Login failed ❌ (no token returned)");
        return;
      }

      // 🔐 STORE TOKEN
      localStorage.setItem("token", token);

      setMessage("Login successful ✅");

      // 🔥 ALWAYS GO TO DASHBOARD
      setTimeout(() => {
        navigate("/dashboard");
      }, 500);

    } catch (error) {
      console.error("Login error:", error);

      // 🔥 HANDLE BACKEND VALIDATION (if any)
      if (error.response?.data?.errors) {
        const apiErrors = error.response.data.errors;
        const formattedErrors = {};

        Object.keys(apiErrors).forEach((key) => {
          const camelKey = key.charAt(0).toLowerCase() + key.slice(1);
          formattedErrors[camelKey] = apiErrors[key][0];
        });

        setErrors(formattedErrors);
      } else {
        // 🔥 HANDLE NORMAL ERRORS (rate limit, invalid login, etc.)
        setMessage(
          error.response?.data || "Invalid credentials ❌"
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "420px",
          borderRadius: "12px",
        }}
      >
        <h2 className="text-center mb-4 fw-bold text-primary">
          Secure Login
        </h2>

        {/* GLOBAL MESSAGE */}
        {message && (
          <div
            className={`alert ${
              message.includes("successful")
                ? "alert-success"
                : "alert-danger"
            } text-center`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          {/* ACCOUNT NUMBER */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Account Number
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaUser className="text-secondary" />
              </span>
              <input
                type="text"
                name="accountNumber"
                className={`form-control ${
                  errors.accountNumber ? "is-invalid" : ""
                }`}
                value={form.accountNumber}
                onChange={(e) =>
                  setForm({
                    ...form,
                    accountNumber: e.target.value.toUpperCase() // 🔒 enforce uppercase
                  })
                }
                placeholder="Enter your account number"
                required
              />
            </div>
            {errors.accountNumber && (
              <small className="text-danger">
                {errors.accountNumber}
              </small>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-light">
                <FaLock className="text-secondary" />
              </span>
              <input
                type="password"
                name="password"
                className={`form-control ${
                  errors.password ? "is-invalid" : ""
                }`}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>
            {errors.password && (
              <small className="text-danger">
                {errors.password}
              </small>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="btn btn-primary w-100 fw-bold py-2 rounded shadow-sm d-flex justify-content-center align-items-center"
            disabled={loading}
          >
            {loading && (
              <span className="spinner-border spinner-border-sm me-2"></span>
            )}
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* LINK */}
        <div className="text-center mt-3">
          <Link
            to="/register"
            className="text-decoration-none fw-semibold"
          >
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}