import ReferralStatus from "./ReferralStatus";
import { formatDate } from "../../utils/dateFormatter";

function Item({ label, children }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{children || "-"}</span>
    </div>
  );
}

export default function ReferralDetails({ referral }) {
  return (
    <div className="panel">
      <div className="panel-head">
        <h3>{referral.id}</h3>
        <ReferralStatus status={referral.status} />
      </div>

      <div className="detail-grid">
        <Item label="Mother">{referral.motherName}</Item>
        <Item label="Age">{referral.age}</Item>
        <Item label="Child">{referral.childName !== "-" ? referral.childName : ""}</Item>
        <Item label="Priority">{referral.priority}</Item>
        <Item label="Referred from">{referral.fromFacility}</Item>
        <Item label="Referred to">{referral.toFacility}</Item>
        <Item label="Date">{formatDate(referral.createdAt)}</Item>
        <Item label="Reason">{referral.reason}</Item>
      </div>

      <div className="detail-item">
        <span className="detail-label">Clinical notes</span>
        <p className="detail-value">{referral.notes || "-"}</p>
      </div>

      <h4 className="section-title">Feedback</h4>
      {referral.feedback?.length ? (
        referral.feedback.map((f) => (
          <div key={f.id} className="feedback-item">
            <p>{f.text}</p>
            <small>{f.author} · {formatDate(f.createdAt)}</small>
          </div>
        ))
      ) : (
        <p className="muted">No feedback yet.</p>
      )}
    </div>
  );
}
