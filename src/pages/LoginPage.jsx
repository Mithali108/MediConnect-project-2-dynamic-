import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login } from "../services/authService";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const demoUser = await login(email, password);
      setUser(demoUser);
      navigate('/dashboard');
    } catch (error) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-page">

      {/* Left Side */}

      <div className="login-left">

        <div className="login-content">

          <span className="tag">
            Trusted Digital Healthcare
          </span>

          <h1>
            Welcome Back to
            <span> MediConnect</span>
          </h1>

          <p>
            Access appointments, manage medical records, connect with
            healthcare professionals, and experience smarter healthcare—
            all from one secure platform.
          </p>

          <div className="features">

            <div className="feature">
              ✔ Secure Authentication
            </div>

            <div className="feature">
              ✔ Book Appointments Anytime
            </div>

            <div className="feature">
              ✔ Digital Health Records
            </div>

            <div className="feature">
              ✔ Video Consultations
            </div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="login-right">

        <div className="login-card">

          <h2>Sign In</h2>

          <p>
            Enter your credentials to continue.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="login-options">

              <label className="remember">
                <input type="checkbox" />
                Remember Me
              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          <div className="signup-link">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

        </div>

      </div>

    </section>
  );
};

export default LoginPage;