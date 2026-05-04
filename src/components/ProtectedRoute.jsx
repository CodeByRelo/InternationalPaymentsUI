import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  const payload = JSON.parse(atob(token.split(".")[1]));

  const role =
    payload[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ];

  // 🔥 role check
  if (requiredRole && role !== requiredRole) {
    return <h1>Access Denied ❌</h1>;
  }

  return children;
}