import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const getUser = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));

      return {
        role: payload[
          "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        ],
        accountNumber: payload["AccountNumber"],
      };
    } catch {
      return null;
    }
  };

  const user = getUser();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container">

        {/* BRAND */}
        <span
          className="navbar-brand fw-bold"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/dashboard")}
        >
          💳 Payments System
        </span>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* COLLAPSIBLE CONTENT */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* CENTER NAV LINKS */}
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <button
                className="nav-link btn btn-link text-white"
                onClick={() => navigate("/dashboard")}
              >
                Dashboard
              </button>
            </li>

            {user?.role === "Customer" && (
              <>
                <li className="nav-item">
                  <button
                    className="nav-link btn btn-link text-white"
                    onClick={() => navigate("/create-payment")}
                  >
                    Create Payment
                  </button>
                </li>

                <li className="nav-item">
                  <button
                    className="nav-link btn btn-link text-white"
                    onClick={() => navigate("/my-payments")}
                  >
                    My Payments
                  </button>
                </li>
              </>
            )}

            {user?.role === "Employee" && (
              <li className="nav-item">
                <button
                  className="nav-link btn btn-link text-white"
                  onClick={() => navigate("/employee")}
                >
                  Employee Panel
                </button>
              </li>
            )}
          </ul>

          {/* RIGHT SIDE */}
          <div className="d-flex align-items-center gap-3">

            {user && (
              <span className="text-white small d-none d-lg-block">
                👤 {user.accountNumber}
              </span>
            )}

            <button
              className="btn btn-light btn-sm fw-semibold"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
}