import { useState } from "react";
import { Offcanvas } from "react-bootstrap";
import { toast } from "react-toastify";
import evaluationsApi from "../../../../api/evaluationsApi";

const METRICS = [
  { key: "performanceScore", label: "Overall Performance", emoji: "⭐" },
  { key: "technique", label: "Technique", emoji: "🥋" },
  { key: "speed", label: "Speed", emoji: "⚡" },
  { key: "strength", label: "Strength", emoji: "💪" },
  { key: "discipline", label: "Discipline", emoji: "🎯" },
  { key: "stamina", label: "Stamina", emoji: "🔥" },
  { key: "teamwork", label: "Teamwork", emoji: "🤝" },
];

const SCORE_LABELS = ["", "Poor", "Fair", "Good", "Great", "Excellent"];
const SCORE_COLORS = [
  "",
  "#e74c3c",
  "#e67e22",
  "#f1c40f",
  "#2ecc71",
  "#27ae60",
];

const StarRating = ({ value, onChange }) => (
  <div className="d-flex gap-1 justify-content-end">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        onClick={() => onChange(n)}
        style={{
          width: 40,
          height: 40,
          borderRadius: 8,
          border: "2px solid",
          borderColor: n <= value ? SCORE_COLORS[value] : "#444",
          background: n <= value ? SCORE_COLORS[value] : "transparent",
          color: n <= value ? "#fff" : "#888",
          fontSize: 16,
          fontWeight: "bold",
          cursor: "pointer",
          transition: "all 0.15s",
        }}
      >
        {n}
      </button>
    ))}
  </div>
);

const defaultScores = () =>
  METRICS.reduce((acc, m) => ({ ...acc, [m.key]: 3 }), {});

const EvaluationForm = ({ show, onHide, member, onSaved }) => {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [attendance, setAttendance] = useState(true);
  const [scores, setScores] = useState(defaultScores());
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handleScore = (key, val) =>
    setScores((prev) => ({ ...prev, [key]: val }));

  const handleHide = () => {
    setScores(defaultScores());
    setNote("");
    setDate(today);
    setAttendance(true);
    onHide();
  };

  const handleSubmit = async () => {
    if (!member?._id) return;
    setLoading(true);
    try {
      await evaluationsApi.create({
        member: member._id,
        date,
        attendance,
        ...scores,
        note,
      });
      toast.success("Evaluation saved!");
      if (onSaved) onSaved();
      handleHide();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save evaluation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Offcanvas
      show={show}
      onHide={handleHide}
      placement="end"
      className="offcanvas-end custom-offcanvas"
    >
      <div className="offcanvas-header border-bottom">
        <div>
          <h5 className="mb-0">Evaluate Athlete</h5>
          {member && (
            <small className="text-muted">
              {member.firstName} {member.lastName} — {member.sport}
            </small>
          )}
        </div>
        <button type="button" className="btn-close" onClick={handleHide} />
      </div>

      <div className="offcanvas-body">
        {/* Date */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Session Date</label>
          <input
            type="date"
            className="form-control"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* Attendance */}
        <div className="mb-4">
          <label className="form-label fw-semibold">Attendance</label>
          <div className="d-flex gap-2">
            <button
              type="button"
              className={`btn btn-lg flex-fill ${attendance ? "btn-success" : "btn-outline-secondary"}`}
              onClick={() => setAttendance(true)}
              style={{ fontSize: 22 }}
            >
              ✅ Present
            </button>
            <button
              type="button"
              className={`btn btn-lg flex-fill ${!attendance ? "btn-danger" : "btn-outline-secondary"}`}
              onClick={() => setAttendance(false)}
              style={{ fontSize: 22 }}
            >
              ❌ Absent
            </button>
          </div>
        </div>

        {/* Metric Scores */}
        {attendance && (
          <>
            <p className="text-muted mb-2" style={{ fontSize: 13 }}>
              Tap a score for each metric (1 = Poor, 5 = Excellent)
            </p>
            {METRICS.map((m) => (
              <div
                key={m.key}
                className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom"
              >
                <div>
                  <span style={{ fontSize: 18 }}>{m.emoji}</span>{" "}
                  <span className="fw-medium" style={{ fontSize: 14 }}>
                    {m.label}
                  </span>
                  <br />
                  <small
                    style={{
                      color: SCORE_COLORS[scores[m.key]],
                      fontSize: 12,
                    }}
                  >
                    {SCORE_LABELS[scores[m.key]]}
                  </small>
                </div>
                <StarRating
                  value={scores[m.key]}
                  onChange={(v) => handleScore(m.key, v)}
                />
              </div>
            ))}

            {/* Note */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Coach Note{" "}
                <span className="text-muted fw-normal">(optional)</span>
              </label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Any specific observation for this athlete..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </>
        )}

        <button
          className="btn btn-primary w-100 btn-lg"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <span className="spinner-border spinner-border-sm me-2" />
          ) : null}
          Save Evaluation
        </button>
      </div>
    </Offcanvas>
  );
};

export default EvaluationForm;
