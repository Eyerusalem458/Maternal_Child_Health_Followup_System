import { useEffect, useState } from "react";
import { adminFacility, getMyFacility, getUsers, roleLabel, updateMyFacility, USER_ROLES } from "../../api/user.api";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import Modal from "../../components/common/Modal";
import { isNotEmpty } from "../../utils/validators";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

// The admin works in one facility: they see its details, can update its
// contact information, and see how many staff it has. No create / delete.
export default function FacilityManagement() {
  const { user } = useAuth();
  const name = adminFacility(user);
  const [facility, setFacility] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(null);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([getMyFacility(name), getUsers({ facility: name })])
      .then(([f, u]) => { setFacility(f.data.data); setUsers(u.data.data); })
      .catch((err) => setError(err.response?.data?.message || "Could not load your facility."))
      .finally(() => setLoading(false));
  }, [name]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!isNotEmpty(form.location)) { setFormError("Location is required."); return; }
    setSaving(true);
    setFormError("");
    try {
      const res = await updateMyFacility(name, { location: form.location.trim(), phone: form.phone.trim() });
      setFacility(res.data.data);
      setForm(null);
    } catch (err) {
      setFormError(err.response?.data?.message || "Could not save the changes.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>My facility</h1>
        {facility && (
          <Button onClick={() => { setFormError(""); setForm({ location: facility.location, phone: facility.phone }); }}>
            Edit contact details
          </Button>
        )}
      </div>

      {error ? (
        <p className="form-error">{error}</p>
      ) : (
        <>
          <div className="panel">
            <div className="panel-head"><h3>{facility.name}</h3></div>
            <div className="detail-grid">
              <Item label="Type">{facility.type}</Item>
              <Item label="Location">{facility.location}</Item>
              <Item label="Phone">{facility.phone}</Item>
              <Item label="Staff accounts">{users.length}</Item>
            </div>
          </div>

          <h3 className="section-title">Staff by role</h3>
          <div className="panel">
            <ul className="plain-list">
              {USER_ROLES.map((r) => (
                <li key={r.value}>
                  <span>{roleLabel(r.value)}</span>
                  <strong>{users.filter((u) => u.role === r.value).length}</strong>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <Modal open={!!form} title="Edit contact details" onClose={() => setForm(null)}>
        {form && (
          <form className="form-stack" onSubmit={handleSave} noValidate>
            <label>Location
              <input value={form.location} onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))} />
            </label>
            <label>Phone
              <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
            </label>
            {formError && <p className="form-error">{formError}</p>}
            <div className="action-row">
              <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
              <Button variant="secondary" onClick={() => setForm(null)}>Cancel</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
