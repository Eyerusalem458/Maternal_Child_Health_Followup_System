import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { isNotEmpty } from "../../utils/validators";

const APP_NAME = "MEKENET MCH";
const APP_NAME_AM = "መቀነት";
const TAGLINE_AM = "ጤናማ እናት ጤናማ ልጅ ለብሩህ ወደፊት";
const TAGLINE_EN = "Healthy Mother, Healthy Child, Brighter Future";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(localStorage.getItem("rememberedEmail") || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!isNotEmpty(email)) return setError("Enter your username or email");
    if (!isNotEmpty(password)) return setError("Password is required");

    try {
      setLoading(true);
      const user = await login(email, password);
      if (remember) localStorage.setItem("rememberedEmail", email);
      else localStorage.removeItem("rememberedEmail");
      navigate(`/${user.role}`, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* full-height photo on the left */}
      <div className="login-photo"><div className="login-photo-img" /></div>

      {/* skyline (bottom left) */}
      <svg className="login-skyline" viewBox="0 0 260 150" aria-hidden="true">
        <g fill="#a9c5ec" opacity=".75">
          <rect x="46" y="84" width="6" height="66" />
          <ellipse cx="49" cy="80" rx="42" ry="12" />
          <path d="M108 150V118a40 34 0 0 1 80 0v32z" />
          <rect x="146" y="72" width="3" height="16" />
          <rect x="206" y="40" width="16" height="110" />
          <path d="M203 40h22l-11-20z" />
          <rect x="200" y="76" width="28" height="6" />
        </g>
      </svg>

      {/* wave (bottom right) */}
      <svg className="login-wave" viewBox="0 0 600 140" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 140C140 70 300 130 600 30V140z" fill="#1e3a8a" />
        <path d="M120 140C250 96 400 132 600 80V140z" fill="#2563eb" />
      </svg>

      <div className="login-right">
        <div className="login-brand">
          <svg viewBox="0 0 100 90" width="104" height="94" aria-hidden="true">
            <defs>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#1e40af" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <path
              d="M50 84C20 62 6 46 6 28 6 14 17 6 29 6c9 0 17 5 21 13 4-8 12-13 21-13 12 0 23 8 23 22 0 18-14 34-44 56z"
              fill="none" stroke="url(#heartGrad)" strokeWidth="7" strokeLinejoin="round"
            />
            <circle cx="38" cy="34" r="9" fill="#1d4ed8" />
            <path d="M20 66c1-14 12-20 24-17 7 2 11 8 11 17z" fill="#1d4ed8" />
            <circle cx="62" cy="44" r="6" fill="#2563eb" />
            <path d="M52 66c0-8 6-12 12-10 6 2 8 6 8 10z" fill="#2563eb" />
            <path d="M80 8v14M73 15h14" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div className="login-brand-am">{APP_NAME_AM}</div>
          <div className="login-brand-en">{APP_NAME}</div>
          <div className="login-brand-tag-am">{TAGLINE_AM}</div>
          <div className="login-brand-tag-en">{TAGLINE_EN}</div>
        </div>

        <form className="login-card" onSubmit={handleSubmit}>
          <h1>Welcome Back!</h1>
          <p className="login-sub">Sign in to continue to Mekenet MCH</p>

          <div className="login-field">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z" />
            </svg>
            <input
              type="text"
              placeholder="Username or Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="login-field">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M17 9V7a5 5 0 0 0-10 0v2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-8-2a3 3 0 0 1 6 0v2H9z" />
            </svg>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="login-eye"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                <circle cx="12" cy="12" r="3" />
                {!showPassword && <path d="M3 3l18 18" />}
              </svg>
            </button>
          </div>

          <div className="login-row">
            <label className="login-remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Remember Me
            </label>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="login-submit" disabled={loading}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
            </svg>
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <div className="login-or"><span>or</span></div>
          <p className="login-secure">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="#2563eb" aria-hidden="true">
              <path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" />
            </svg>
            Secure · Reliable · For a Healthier Ethiopia
          </p>
        </form>
      </div>
    </div>
  );
}
