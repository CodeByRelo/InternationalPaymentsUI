import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";

import CreatePayment from "./pages/CreatePayment";
import MyPayments from "./pages/MyPayments";

import EmployeeDashboard from "./pages/EmployeeDashBoard";

// NEW ADMIN PAGES
import ManageUsers from "./pages/ManageUsers";
import CreateEmployee from "./pages/CreateEmployee";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* ---------------- PUBLIC ROUTES ---------------- */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ---------------- PROTECTED USER ROUTES ---------------- */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-payment"
        element={
          <ProtectedRoute>
            <CreatePayment />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-payments"
        element={
          <ProtectedRoute requiredRole="Customer">
            <MyPayments />
          </ProtectedRoute>
        }
      />

      {/* ---------------- EMPLOYEE DASHBOARD ---------------- */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute requiredRole="Employee">
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />

      {/* ---------------- ADMIN / EMPLOYEE MANAGEMENT ROUTES ---------------- */}

      <Route
        path="/manage-users"
        element={
          <ProtectedRoute requiredRole="Employee">
            <ManageUsers />
          </ProtectedRoute>
        }
      />

      <Route
        path="/create-employee"
        element={
          <ProtectedRoute requiredRole="Employee">
            <CreateEmployee />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;