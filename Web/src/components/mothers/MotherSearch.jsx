import SearchBar from "../common/SearchBar";
import { facilities } from "../../data/sampleData";
import { MOTHER_STAGES, MOTHER_RISKS, RISK_LABELS } from "../../api/mother.api";

// filters: { search, stage, risk, facility }   onChange(partial) merges into the filters
export default function MotherSearch({ filters, onChange }) {
  return (
    <div className="toolbar">
      <SearchBar
        value={filters.search}
        onChange={(v) => onChange({ search: v })}
        placeholder="Search by name, ID, HEW or facility..."
      />
      <select value={filters.stage} onChange={(e) => onChange({ stage: e.target.value })}>
        <option value="">All stages</option>
        {MOTHER_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <select value={filters.risk} onChange={(e) => onChange({ risk: e.target.value })}>
        <option value="">All risk levels</option>
        {MOTHER_RISKS.map((r) => <option key={r} value={r}>{RISK_LABELS[r]}</option>)}
      </select>
      <select value={filters.facility} onChange={(e) => onChange({ facility: e.target.value })}>
        <option value="">All facilities</option>
        {facilities.map((f) => <option key={f} value={f}>{f}</option>)}
      </select>
    </div>
  );
}
