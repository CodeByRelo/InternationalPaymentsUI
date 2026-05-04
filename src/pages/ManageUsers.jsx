import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("All");

  // ---------------------------
  // FETCH USERS
  // ---------------------------
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/users/all");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---------------------------
  // DELETE USER
  // ---------------------------
  const deleteUser = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/api/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Failed to delete user");
    }
  };

  // ---------------------------
  // FILTER USERS
  // ---------------------------
  const filteredUsers =
    filter === "All"
      ? users
      : users.filter((u) => u.role === filter);

  return (
    <>
      <Navbar />

      <div className="container my-5">
        <h2 className="fw-bold text-primary mb-3">Manage Users</h2>

        {/* FILTER BUTTONS */}
        <div className="mb-4">
          <button
            className={`btn me-2 ${filter === "All" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("All")}
          >
            All
          </button>

          <button
            className={`btn me-2 ${filter === "Employee" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("Employee")}
          >
            Employees
          </button>

          <button
            className={`btn ${filter === "Customer" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("Customer")}
          >
            Customers
          </button>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="d-flex align-items-center">
            <div className="spinner-border text-primary me-2"></div>
            <span>Loading users...</span>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Account</th>
                  <th>Role</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted">
                      No users found
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="fw-semibold">{u.fullName}</td>
                      <td>{u.accountNumber}</td>
                      <td>
                        <span
                          className={`badge ${
                            u.role === "Employee"
                              ? "bg-primary"
                              : "bg-success"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => deleteUser(u.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}