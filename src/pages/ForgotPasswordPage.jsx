import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase/config";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await sendPasswordResetEmail(auth, email);

      setMessage(
        "If an account exists with this email, a password reset link has been sent."
      );

      toast.success("Password reset email sent!");
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      toast.error("Unable to send reset email.");
    }
  };

  return (
    <section className="forgot-password-page">

      <div className="forgot-card">

        <div className="forgot-icon">
          🔒
        </div>

        <h1>Forgot Password?</h1>

        <p className="subtitle">
          Enter your registered email address and we'll send you a secure link
          to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="forgot-form">

          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {message && (
            <div className="message-box">
              {message}
            </div>
          )}

          <button type="submit">
            Send Reset Link
          </button>

        </form>

        <div className="back-login">
          Remember your password?
          <a href="/login"> Sign In</a>
        </div>

      </div>

      <ToastContainer position="bottom-right" />

    </section>
  );
};

export default ForgotPasswordPage;