import { useState } from "react";
import Button from "../common/Button";
import { isNotEmpty } from "../../utils/validators";

export default function ReferralFeedbackForm({ onSubmit, loading }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isNotEmpty(text)) return setError("Please write your feedback");
    setError("");
    onSubmit(text.trim());
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <label>
        Feedback to the referring facility
        <textarea
          rows="6"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Diagnosis, treatment given, and follow-up advice..."
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <Button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit feedback"}
      </Button>
    </form>
  );
}
