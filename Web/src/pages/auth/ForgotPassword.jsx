import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPasswordRequest } from "../../api/auth.api";
import { isNotEmpty } from "../../utils/validators";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    if (!isNotEmpty(email)) return setError("Enter your username or email");

    try {
      setLoading(true);
      await forgotPasswordRequest(email);
      setMessage("If the account exists, reset instructions have been sent.");
    } catch (err) {
      setError(err.response?.data?.message || "Request failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fp-page">
      <form className="fp-card" onSubmit={handleSubmit}>
        <div className="fp-brand">
          <div className="login-brand-am">መቀነት</div>
          <div className="login-brand-en">MEKENET MCH</div>
        </div>
        <h1>Forgot Password?</h1>
        <p className="login-sub">Enter your username or email and we will send reset instructions.</p>

        <div className="login-field">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />
          </svg>
          <input type="text" placeholder="Username or Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        {error && <p className="form-error">{error}</p>}
        {message && <p className="form-success">{message}</p>}

        <button type="submit" className="login-submit" disabled={loading}>
          {loading ? "Sending..." : "Send reset link"}
        </button>
        <Link to="/login" className="fp-back">Back to Sign In</Link>
      </form>
    </div>
  );
}
