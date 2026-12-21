import { useState } from "react";
import Button from "../common/Button";
import { isNotEmpty } from "../../utils/validators";
import { OUTCOME_OPTIONS } from "../../api/referral.api";

// Saving this form completes the referral (outcome and feedback are both required)
export default function ReferralFeedbackForm({ onSubmit, loading }) {
  const [outcome, setOutcome] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!outcome) return setError("Select the referral outcome");
    if (!isNotEmpty(text)) return setError("Write the feedback for the referring CHW");
    setError("");
    onSubmit({ outcome, feedback: text.trim() });
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <label>
        Referral outcome
        <select value={outcome} onChange={(e) => setOutcome(e.target.value)}>
          <option value="">Select an outcome</option>
          {OUTCOME_OPTIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        Feedback to the referring CHW
        <textarea
          rows="6"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What was done at the facility and what the CHW should follow up on..."
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save and complete referral"}
      </Button>
    </form>
  );
}
