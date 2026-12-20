import { useState } from "react";
import Button from "../common/Button";
import { USER_ROLES } from "../../api/user.api";
import { isNotEmpty, isValidEmail } from "../../utils/validators";

const PHONE_RE = /^(\+251|0)9\d{8}$/;

// Shared by CreateUser and EditUser. onSubmit(values) must return a promise.
// `facility` is the admin's own facility: every user is created inside it.
export default function UserForm({ facility, initial = {}, isEdit = false, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState({
    name: "", email: "", phone: "", role: "professional", password: "", ...initial,
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const validate = () => {
    if (!isNotEmpty(values.name)) return "Full name is required.";
    if (!isValidEmail(values.email)) return "Enter a valid email address.";
    if (!PHONE_RE.test(values.phone.replace(/\s/g, ""))) return "Enter a valid Ethiopian mobile number (e.g. +251911234567).";
    if (!isEdit && values.password.length < 6) return "Temporary password must be at least 6 characters.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const problem = validate();
    if (problem) { setError(problem); return; }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.replace(/\s/g, ""),
      role: values.role,
      facility,
    };
    if (!isEdit) payload.password = values.password;

    setSaving(true);
    setError("");
    try {
      await onSubmit(payload);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save the user.");
      setSaving(false);
    }
  };

  return (
    <form className="panel form-stack" onSubmit={handleSubmit} noValidate>
      <label>Full name
        <input value={values.name} onChange={set("name")} placeholder="e.g. Meron Alemu" />
      </label>
      <label>Email
        <input type="email" value={values.email} onChange={set("email")} placeholder="name@example.com" />
      </label>
      <label>Phone number
        <input value={values.phone} onChange={set("phone")} placeholder="+251911234567" />
      </label>
      <label>Role
        <select value={values.role} onChange={set("role")}>
          {USER_ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
      </label>
      <label>Health facility
        <input value={facility} readOnly disabled />
      </label>
      {!isEdit && (
        <label>Temporary password
          <input type="password" value={values.password} onChange={set("password")} autoComplete="new-password" />
        </label>
      )}

      {error && <p className="form-error">{error}</p>}

      <div className="action-row">
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : submitLabel}</Button>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
