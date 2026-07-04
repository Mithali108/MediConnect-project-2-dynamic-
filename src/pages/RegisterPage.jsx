import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase/config";
import { saveUserProfile } from "../services/userService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RegisterPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await saveUserProfile(userCredential.user.uid, {
        fullName: name,
        email,
        role,
      });

      toast.success("Account created successfully!");
      navigate('/dashboard');
    } catch (error) {
      setError("Unable to create your account. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section className="register-page">

      {/* Left Side */}

      <div className="register-left">

        <div className="register-content">

          <span className="tag">
            Join MediConnect
          </span>

          <h1>
            Create your
            <span> healthcare account</span>
          </h1>

          <p>
            Connect with healthcare professionals, manage appointments,
            access medical records, and experience secure digital healthcare.
          </p>

          <div className="benefits">

            <div className="benefit">
              ✔ Easy Appointment Booking
            </div>

            <div className="benefit">
              ✔ Secure Medical Records
            </div>

            <div className="benefit">
              ✔ Video Consultations
            </div>

            <div className="benefit">
              ✔ Trusted Healthcare Platform
            </div>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="register-right">

        <div className="register-card">

          <h2>Create Account</h2>

          <p>Complete the details below to get started.</p>

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label>Register As</label>

            <div className="role-selector">

              <button
                type="button"
                className={role === "patient" ? "role active" : "role"}
                onClick={() => setRole("patient")}
              >
                Patient
              </button>

              <button
                type="button"
                className={role === "doctor" ? "role active" : "role"}
                onClick={() => setRole("doctor")}
              >
                Doctor
              </button>

            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="register-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <div className="login-link">
            Already have an account?
            <Link to="/login"> Sign In</Link>
          </div>

        </div>

      </div>

      <ToastContainer position="bottom-right" />

    </section>
  );
};

export default RegisterPage;