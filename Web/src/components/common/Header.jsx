import { useAuth } from "../../hooks/useAuth";
import Button from "./Button";

export default function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <div className="header-brand">
        <svg viewBox="0 0 100 90" width="38" height="34" aria-hidden="true">
          <path
            d="M50 84C20 62 6 46 6 28 6 14 17 6 29 6c9 0 17 5 21 13 4-8 12-13 21-13 12 0 23 8 23 22 0 18-14 34-44 56z"
            fill="none" stroke="#ffffff" strokeWidth="8" strokeLinejoin="round"
          />
          <circle cx="38" cy="34" r="9" fill="#ffffff" />
          <path d="M20 66c1-14 12-20 24-17 7 2 11 8 11 17z" fill="#ffffff" />
          <circle cx="62" cy="44" r="6" fill="#bae6fd" />
          <path d="M52 66c0-8 6-12 12-10 6 2 8 6 8 10z" fill="#bae6fd" />
        </svg>
        <div className="header-title">
          <span className="header-am">መቀነት</span>
          <span className="header-en">MEKENET MCH</span>
        </div>
      </div>
      <div className="header-user">
        <span className="header-name">{user?.name || user?.email} <small>({user?.role})</small></span>
        <Button variant="secondary" onClick={logout}>Logout</Button>
      </div>
    </header>
  );
}
