import { Link } from "react-router-dom";
import secureImg from "../assets/secure.jpg";
import fastImg from "../assets/fast.jpg";
import controlImg from "../assets/control.jpg";

export default function Landing() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">
            Secure Payments Made Simple
          </h1>

          <p className="lead mb-4">
            Send, verify, and manage international payments with ease using our
            SWIFT-powered system.
          </p>

          <div className="d-flex justify-content-center gap-3">
            <Link to="/register" className="btn btn-light btn-lg fw-semibold">
              Get Started
            </Link>

            <Link to="/login" className="btn btn-outline-light btn-lg">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Our System?</h2>

          <div className="row">
            <div className="col-md-4 mb-4">
              <img src={secureImg} className="img-fluid rounded mb-3" alt="Secure" />
              <h5 className="fw-semibold">Secure Transactions</h5>
              <p className="text-muted">
                All payments are protected with role-based authentication and
                verification.
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <img src={fastImg} className="img-fluid rounded mb-3" alt="Fast" />
              <h5 className="fw-semibold">Fast Processing</h5>
              <p className="text-muted">
                Payments move quickly from creation to SWIFT completion.
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <img src={controlImg} className="img-fluid rounded mb-3" alt="Control" />
              <h5 className="fw-semibold">Full Control</h5>
              <p className="text-muted">
                Track and manage your payments every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">How It Works</h2>

          <div className="row">
            <div className="col-md-4">
              <h5 className="fw-semibold">1. Create Payment</h5>
              <p className="text-muted">
                Customers submit payment details securely.
              </p>
            </div>

            <div className="col-md-4">
              <h5 className="fw-semibold">2. Verification</h5>
              <p className="text-muted">
                Employees verify and approve transactions.
              </p>
            </div>

            <div className="col-md-4">
              <h5 className="fw-semibold">3. Completion</h5>
              <p className="text-muted">
                Payments are sent through SWIFT (simulated).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to Get Started?</h2>
          <p className="mb-4 text-muted">
            Join now and start managing your payments efficiently.
          </p>

          <Link to="/register" className="btn btn-primary btn-lg">
            Create an Account
          </Link>
        </div>
      </section>

    </div>
  );
}