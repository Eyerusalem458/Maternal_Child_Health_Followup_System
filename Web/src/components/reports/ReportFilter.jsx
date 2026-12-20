import Button from "../common/Button";
import { facilities } from "../../data/sampleData";

// filters: { from, to, facility }   onChange(partial)   onReset()
export default function ReportFilter({ filters, onChange, onReset }) {
  return (
    <div className="panel report-filter">
      <label>
        <span className="detail-label">From</span>
        <input type="date" value={filters.from} max={filters.to || undefined} onChange={(e) => onChange({ from: e.target.value })} />
      </label>
      <label>
        <span className="detail-label">To</span>
        <input type="date" value={filters.to} min={filters.from || undefined} onChange={(e) => onChange({ to: e.target.value })} />
      </label>
      <label>
        <span className="detail-label">Facility</span>
        <select value={filters.facility} onChange={(e) => onChange({ facility: e.target.value })}>
          <option value="">All facilities</option>
          {facilities.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
      </label>
      <Button variant="secondary" onClick={onReset}>Reset</Button>
    </div>
  );
}
