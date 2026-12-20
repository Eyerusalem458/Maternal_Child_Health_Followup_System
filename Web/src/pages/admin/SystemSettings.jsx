import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "../../api/user.api";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import { isNotEmpty } from "../../utils/validators";

const NUMBER_FIELDS = [
  { key: "reminderDaysBefore", label: "Send appointment reminders (days before)", min: 0, max: 14 },
  { key: "maxSmsRetries", label: "Maximum SMS retries", min: 0, max: 10 },
  { key: "retryIntervalMinutes", label: "Minutes between SMS retries", min: 1, max: 1440 },
  { key: "sessionTimeoutMinutes", label: "Session timeout (minutes)", min: 5, max: 480 },
  { key: "passwordMinLength", label: "Minimum password length", min: 6, max: 32 },
];

export default function SystemSettings() {
  const [values, setValues] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings()
      .then((res) => setValues(res.data.data))
      .catch(() => setError("Could not load settings."))
      .finally(() => setLoading(false));
  }, []);

  const change = (key, value) => { setValues((v) => ({ ...v, [key]: value })); setSaved(false); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isNotEmpty(values.systemName) || !isNotEmpty(values.smsSenderName)) {
      setError("System name and SMS sender name are required.");
      return;
    }
    for (const f of NUMBER_FIELDS) {
      const n = Number(values[f.key]);
      if (!Number.isInteger(n) || n < f.min || n > f.max) {
        setError(`${f.label} must be a whole number between ${f.min} and ${f.max}.`);
        return;
      }
    }
    setSaving(true);
    setError("");
    try {
      const payload = { ...values };
      NUMBER_FIELDS.forEach((f) => { payload[f.key] = Number(payload[f.key]); });
      const res = await updateSettings(payload);
      setValues(res.data.data);
      setSaved(true);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-head">
        <h1>System settings</h1>
      </div>

      {!values ? (
        <p className="form-error">{error}</p>
      ) : (
        <form className="panel form-stack" onSubmit={handleSubmit} noValidate>
          <h3 className="section-title">General</h3>
          <label>System name
            <input value={values.systemName} onChange={(e) => change("systemName", e.target.value)} />
          </label>

          <h3 className="section-title">SMS notifications</h3>
          <label className="check-row">
            <input type="checkbox" checked={values.smsEnabled} onChange={(e) => change("smsEnabled", e.target.checked)} />
            Enable SMS notifications
          </label>
          <label>SMS sender name
            <input value={values.smsSenderName} onChange={(e) => change("smsSenderName", e.target.value)} />
          </label>
          {NUMBER_FIELDS.slice(0, 3).map((f) => (
            <label key={f.key}>{f.label}
              <input type="number" min={f.min} max={f.max} value={values[f.key]} onChange={(e) => change(f.key, e.target.value)} />
            </label>
          ))}

          <h3 className="section-title">Security</h3>
          {NUMBER_FIELDS.slice(3).map((f) => (
            <label key={f.key}>{f.label}
              <input type="number" min={f.min} max={f.max} value={values[f.key]} onChange={(e) => change(f.key, e.target.value)} />
            </label>
          ))}

          {error && <p className="form-error">{error}</p>}
          {saved && <p className="form-success">Settings saved.</p>}
          <div className="action-row">
            <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save settings"}</Button>
          </div>
        </form>
      )}
    </div>
  );
}
