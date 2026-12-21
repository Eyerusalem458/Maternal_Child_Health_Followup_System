import ReferralStatus, { UrgencyBadge } from "./ReferralStatus";
import { formatDate } from "../../utils/dateFormatter";
import { getPatientName } from "../../api/referral.api";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function ReferralDetails({ referral }) {
  const s = referral.summary || {};
  const visit = s.lastVisit;

  return (
    <div className="stack">
      {/* referral */}
      <div className="panel">
        <div className="panel-head">
          <h3>{referral.id}</h3>
          <div className="badge-row">
            <UrgencyBadge urgency={referral.urgency} />
            <ReferralStatus status={referral.status} />
          </div>
        </div>
        <div className="detail-grid">
          <Item label="Patient">{getPatientName(referral)} ({referral.patientType === "child" ? "Child" : "Mother"})</Item>
          <Item label="Referred by">
            {referral.referredBy ? `${referral.referredBy.name}, ${referral.referredBy.kebele}` : ""}
          </Item>
          <Item label="Referred from">{referral.fromFacility}</Item>
          <Item label="Referred to">{referral.toFacility}</Item>
          <Item label="Date">{formatDate(referral.createdAt)}</Item>
          <Item label="Reason">{referral.reason}</Item>
        </div>
        <div className="detail-item">
          <span className="detail-label">Notes from the CHW</span>
          <p className="detail-value">{referral.notes || "-"}</p>
        </div>
        {referral.status === "cancelled" && (
          <div className="detail-item" style={{ marginTop: 12 }}>
            <span className="detail-label">Reason for returning the referral</span>
            <p className="detail-value">{referral.cancelReason || "-"}</p>
          </div>
        )}
      </div>

      {/* patient summary */}
      <div className="panel">
        <h3 className="section-title" style={{ marginTop: 0 }}>Patient summary</h3>
        <div className="detail-grid">
          <Item label="Age">{s.ageText}</Item>
          <Item label="Kebele">{s.kebele}</Item>
          {s.pregnancy && <Item label="Pregnancy">{s.pregnancy}</Item>}
          {s.vaccination && <Item label="Vaccination">{s.vaccination}</Item>}
          <Item label="Last visit">{visit ? formatDate(visit.date) : ""}</Item>
          {visit?.bp && <Item label="Blood pressure">{visit.bp}</Item>}
          <Item label="Weight">{visit?.weight}</Item>
        </div>
        <div className="detail-item">
          <span className="detail-label">Danger signs recorded</span>
          {visit?.dangerSigns?.length ? (
            <div className="chip-list">
              {visit.dangerSigns.map((d) => (
                <span key={d} className="chip-danger">{d}</span>
              ))}
            </div>
          ) : (
            <span className="detail-value">None recorded</span>
          )}
        </div>
      </div>

      {/* outcome and feedback (one per referral) */}
      <div className="panel">
        <h3 className="section-title" style={{ marginTop: 0 }}>Outcome and feedback</h3>
        {referral.feedback ? (
          <div className="feedback-item">
            <p><strong>{referral.feedback.outcome}</strong></p>
            <p>{referral.feedback.text}</p>
            <small>{referral.feedback.author} · {formatDate(referral.feedback.createdAt)}</small>
          </div>
        ) : (
          <p className="muted">No outcome or feedback recorded yet.</p>
        )}
      </div>
    </div>
  );
}
