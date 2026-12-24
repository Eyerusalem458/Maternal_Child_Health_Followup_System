import SearchBar from "../common/SearchBar";
import Button from "../common/Button";
import { SMS_CATEGORIES, SMS_CATEGORY_LABELS, SMS_STATUSES, SMS_STATUS_LABELS } from "../../api/sms.api";

// Controlled filter bar: filters = { search, status, category, dateFrom, dateTo }
export default function SMSFilter({ filters, onChange, onReset }) {
  const set = (key) => (value) => onChange({ ...filters, [key]: value });

  return (
    <div className="toolbar sms-filter">
      <SearchBar value={filters.search} onChange={set("search")} placeholder="Search recipient, phone, ID or text..." />

      <select value={filters.status} onChange={(e) => set("status")(e.target.value)} aria-label="Status">
        <option value="">All statuses</option>
        {SMS_STATUSES.map((s) => <option key={s} value={s}>{SMS_STATUS_LABELS[s]}</option>)}
      </select>

      <select value={filters.category} onChange={(e) => set("category")(e.target.value)} aria-label="Category">
        <option value="">All categories</option>
        {SMS_CATEGORIES.map((c) => <option key={c} value={c}>{SMS_CATEGORY_LABELS[c]}</option>)}
      </select>

      <label className="date-field">
        <span>From</span>
        <input type="date" value={filters.dateFrom} max={filters.dateTo || undefined} onChange={(e) => set("dateFrom")(e.target.value)} />
      </label>
      <label className="date-field">
        <span>To</span>
        <input type="date" value={filters.dateTo} min={filters.dateFrom || undefined} onChange={(e) => set("dateTo")(e.target.value)} />
      </label>

      <Button variant="secondary" onClick={onReset}>Reset</Button>
    </div>
  );
}
