
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await API.post("/auth/login", formData);

      login(response.data.user, response.data.token);

      if (response.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (response.data.user.role === "recruiter") {
        navigate("/recruiter/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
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
          <span className="auth-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>

          <h1>
            Your career.
            <br />
            Your <span>next move.</span>
          </h1>

          <p>
            Discover opportunities, connect with employers and take the next
            step towards building your future.
          </p>

          <div className="auth-feature-list">
            <div>✓ Discover relevant job opportunities</div>
            <div>✓ Track your applications</div>
            <div>✓ Build your professional future</div>
          </div>

          <div className="auth-info-footer">
            Find opportunities. Build possibilities.
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-icon">✦</div>

          <span className="auth-card-label">WELCOME BACK</span>
          <h2>Sign in to Hirely</h2>
          <p className="auth-subtitle">
            Enter your details to access your account.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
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
              <label htmlFor="login-password">Password</label>

              <div className="auth-password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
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
              <div className="auth-message auth-error" role="alert">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in to your account"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account?
            <Link to="/register">Create account</Link>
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

export default Login;
