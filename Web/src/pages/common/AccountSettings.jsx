import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { changePassword, getAccount, MIN_PASSWORD_LENGTH, updateAccount } from "../../api/account.api";
import { roleLabel } from "../../api/user.api";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import "../../assets/styles/sms.css"; // form / input styles (safe to import twice)

const PHONE_RE = /^(\+251|0)9\d{8}$/;
const EMPTY_PW = { currentPassword: "", newPassword: "", confirm: "" };

const Msg = ({ m }) => (m.text ? <p className={m.type === "ok" ? "form-success" : "form-error"}>{m.text}</p> : null);

// Shared by every role: profile + change password.
export default function AccountSettings() {
  const { user } = useAuth();
  const [account, setAccount] = useState(null);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [profileMsg, setProfileMsg] = useState({ type: "", text: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const [pw, setPw] = useState(EMPTY_PW);
  const [pwMsg, setPwMsg] = useState({ type: "", text: "" });
  const [savingPw, setSavingPw] = useState(false);

  useEffect(() => {
    getAccount(user)
      .then((res) => { setAccount(res.data.data); setPhone(res.data.data.phone || ""); })
      .catch(() => setLoadError("Could not load your account."))
      .finally(() => setLoading(false));
  }, [user]);

  const saveProfile = async (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\s/g, "");
    if (!PHONE_RE.test(cleaned)) {
      setProfileMsg({ type: "error", text: "Enter a valid Ethiopian mobile number (e.g. +251911234567)." });
      return;
    }
    setSavingProfile(true);
    setProfileMsg({ type: "", text: "" });
    try {
      await updateAccount(user, { phone: cleaned });
      setPhone(cleaned);
      setProfileMsg({ type: "ok", text: "Profile updated." });
    } catch (err) {
      setProfileMsg({ type: "error", text: err.response?.data?.message || "Could not update your profile." });
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    let problem = "";
    if (!pw.currentPassword) problem = "Enter your current password.";
    else if (pw.newPassword.length < MIN_PASSWORD_LENGTH) problem = `The new password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    else if (pw.newPassword === pw.currentPassword) problem = "The new password must be different from the current one.";
    else if (pw.newPassword !== pw.confirm) problem = "The new password and its confirmation do not match.";
    if (problem) { setPwMsg({ type: "error", text: problem }); return; }

    setSavingPw(true);
    setPwMsg({ type: "", text: "" });
    try {
      await changePassword(user, { currentPassword: pw.currentPassword, newPassword: pw.newPassword });
      setPw(EMPTY_PW);
      setPwMsg({ type: "ok", text: "Password changed." });
    } catch (err) {
      setPwMsg({ type: "error", text: err.response?.data?.message || "Could not change the password." });
    } finally {
      setSavingPw(false);
    }
  };

  const setPwField = (key) => (e) => setPw((p) => ({ ...p, [key]: e.target.value }));

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>Account settings</h1>
      </div>

      {loadError ? (
        <p className="form-error">{loadError}</p>
      ) : (
        <div className="two-col" style={{ alignItems: "start" }}>
          <div>
          <h3 className="section-title">My profile</h3>
          <form className="panel form-stack" onSubmit={saveProfile} noValidate>
            <label>Full name
              <input value={account.name} disabled />
            </label>
            <label>Email
              <input value={account.email} disabled />
            </label>
            <label>Role
              <input value={roleLabel(account.role)} disabled />
            </label>
            {account.facility && (
              <label>Health facility
                <input value={account.facility} disabled />
              </label>
            )}
            <label>Phone number
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+251911234567" />
            </label>
            <Msg m={profileMsg} />
            <div className="action-row">
              <Button type="submit" disabled={savingProfile}>{savingProfile ? "Saving..." : "Save profile"}</Button>
            </div>
          </form>
          </div>

          <div>
          <h3 className="section-title">Change password</h3>
          <form className="panel form-stack" onSubmit={savePassword} noValidate>
            <label>Current password
              <input type="password" value={pw.currentPassword} onChange={setPwField("currentPassword")} autoComplete="current-password" />
            </label>
            <label>New password
              <input type="password" value={pw.newPassword} onChange={setPwField("newPassword")} autoComplete="new-password" />
            </label>
            <label>Confirm new password
              <input type="password" value={pw.confirm} onChange={setPwField("confirm")} autoComplete="new-password" />
            </label>
            <Msg m={pwMsg} />
            <div className="action-row">
              <Button type="submit" disabled={savingPw}>{savingPw ? "Saving..." : "Change password"}</Button>
            </div>
          </form>
          </div>
        </div>
      )}
    </div>
  );
}
