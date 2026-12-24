import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { adminFacility, createUser, isMockMode, resendCredentials, roleLabel } from "../../api/user.api";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";
import UserForm from "../../components/admin/UserForm";

export default function CreateUser() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [created, setCreated] = useState(null);
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [resending, setResending] = useState(false);
  const [formKey, setFormKey] = useState(0);

  const handleResend = async () => {
    setResending(true);
    setNotice({ type: "", text: "" });
    try {
      const res = await resendCredentials(created.id);
      setNotice(
        res.data.data.emailSent
          ? { type: "ok", text: `A new temporary password was emailed to ${created.email}.` }
          : { type: "error", text: "The email could not be sent. Try again later." }
      );
    } catch (err) {
      setNotice({ type: "error", text: err.response?.data?.message || "Could not resend the email." });
    } finally {
      setResending(false);
    }
  };

  if (created) {
    return (
      <div>
        <div className="page-head">
          <h1>User created</h1>
          <Link className="btn btn-secondary" to="/admin/users">Back to users</Link>
        </div>

        <div className="panel form-stack">
          {created.emailSent ? (
            <p className="form-success">
              {created.name} can now log in. The login details were sent to <strong>{created.email}</strong>.
            </p>
          ) : (
            <p className="form-error">
              The account was created, but the email to {created.email} could not be sent. Use "Send again" below.
            </p>
          )}

          <p className="muted">The email contains:</p>
          <ul className="plain-list">
            <li><span>Full name</span><strong>{created.name}</strong></li>
            <li><span>Login email</span><strong>{created.email}</strong></li>
            <li><span>Phone</span><strong>{created.phone}</strong></li>
            <li><span>Role</span><strong>{roleLabel(created.role)}</strong></li>
            <li><span>Health facility</span><strong>{created.facility}</strong></li>
            <li><span>Temporary password</span><strong>included in the email</strong></li>
          </ul>
          {isMockMode && <p className="muted">Demo mode: no real email is sent until the backend is connected.</p>}

          {notice.text && <p className={notice.type === "ok" ? "form-success" : "form-error"}>{notice.text}</p>}

          <div className="action-row">
            <Button variant="secondary" onClick={handleResend} disabled={resending}>
              {resending ? "Sending..." : "Send again"}
            </Button>
            <Button onClick={() => { setCreated(null); setNotice({ type: "", text: "" }); setFormKey((k) => k + 1); }}>
              Create another user
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-head">
        <h1>Create user</h1>
        <Link className="btn btn-secondary" to="/admin/users">Back to users</Link>
      </div>
      <p className="muted" style={{ marginBottom: 14 }}>
        The new user receives an email with these details and the temporary password.
      </p>
      <UserForm
        key={formKey}
        facility={adminFacility(user)}
        submitLabel="Create user and send email"
        onSubmit={async (values) => {
          const res = await createUser(values);
          setCreated(res.data.data);
        }}
        onCancel={() => navigate("/admin/users")}
      />
    </div>
  );
}
