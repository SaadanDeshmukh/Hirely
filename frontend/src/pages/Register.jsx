
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setSuccess(false);
    setLoading(true);

    try {
      const response = await API.post("/auth/register", formData);

      setMessage(response.data.message || "Registration successful!");
      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-decoration auth-decoration-one"></div>
      <div className="auth-decoration auth-decoration-two"></div>

      <Link to="/" className="auth-brand">
        Hirely<span>.</span>
      </Link>

      <div className="auth-layout">
        <div className="auth-info">
          <span className="auth-eyebrow">MAKE YOUR NEXT MOVE</span>

          <h1>
            Opportunities
            <br />
            start with <span>you.</span>
          </h1>

          <p>
            Create your account and explore opportunities that bring you
            closer to your career goals.
          </p>

          <div className="auth-feature-list">
            <div>✓ Create your professional profile</div>
            <div>✓ Explore available opportunities</div>
            <div>✓ Keep track of your applications</div>
          </div>

          <div className="auth-info-footer">
            Your journey to a better career starts here.
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-icon">✦</div>

          <span className="auth-card-label">GET STARTED</span>
          <h2>Create your account</h2>
          <p className="auth-subtitle">
            Join Hirely and start exploring opportunities.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="register-name">Full name</label>
              <input
                id="register-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-email">Email address</label>
              <input
                id="register-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="register-password">Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />

                <button
                  type="button"
                  className="auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {message && (
              <div
                className={`auth-message ${
                  success ? "auth-success" : "auth-error"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create my account"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="auth-switch">
            Already have an account?
            <Link to="/login">Sign in</Link>
          </div>

          <Link to="/" className="auth-back-home">
            ← Back to home
          </Link>
        </div>
      </div>

      <p className="auth-copyright">
        © {new Date().getFullYear()} Hirely. All rights reserved.
      </p>
    </div>
  );
}

export default Register;
