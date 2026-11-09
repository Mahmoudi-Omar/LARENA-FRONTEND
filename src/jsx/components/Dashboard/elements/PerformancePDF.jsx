import { forwardRef } from "react";

const METRICS = [
  { key: "performanceScore", label: "Overall Performance" },
  { key: "technique", label: "Technique" },
  { key: "speed", label: "Speed" },
  { key: "strength", label: "Strength" },
  { key: "discipline", label: "Discipline" },
  { key: "stamina", label: "Stamina" },
  { key: "teamwork", label: "Teamwork" },
];

const BAR_COLORS = {
  5: "#27ae60",
  4: "#2ecc71",
  3: "#f1c40f",
  2: "#e67e22",
  1: "#e74c3c",
};

const avg = (evals, key) => {
  const valid = evals.filter((e) => e[key] != null && e.attendance !== false);
  if (!valid.length) return 0;
  return (valid.reduce((s, e) => s + e[key], 0) / valid.length).toFixed(1);
};

const MetricBar = ({ label, value }) => {
  const pct = ((value / 5) * 100).toFixed(0);
  const color = BAR_COLORS[Math.round(value)] || "#aaa";
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between mb-1">
        <span style={{ fontSize: 13, fontWeight: 600, color: "#333" }}>
          {label}
        </span>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>
          {value}/5
        </span>
      </div>
      <div
        style={{
          background: "#eee",
          borderRadius: 8,
          height: 14,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            background: color,
            height: "100%",
            borderRadius: 8,
            transition: "width 0.6s ease",
          }}
        />
      </div>
    </div>
  );
};

// This component is rendered off-screen, then captured to PDF
const PerformancePDF = forwardRef(
  ({ member, evaluations, dateRange }, ref) => {
    if (!member || !evaluations?.length) return null;

    const attended = evaluations.filter((e) => e.attendance !== false).length;
    const attendancePct = Math.round((attended / evaluations.length) * 100);
    const avgScore = avg(evaluations, "performanceScore");
    const latest = evaluations[0];
    const reportDate = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    return (
      <div
        ref={ref}
        style={{
          width: 700,
          padding: 40,
          fontFamily: "'Segoe UI', Arial, sans-serif",
          background: "#fff",
          color: "#222",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "linear-gradient(135deg, #1a237e, #283593)",
            borderRadius: 12,
            padding: "24px 32px",
            marginBottom: 28,
            color: "#fff",
          }}
        >
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 style={{ fontSize: 26, margin: 0, fontWeight: 800 }}>
                🏟️ L'ARENA
              </h1>
              <p style={{ margin: 0, opacity: 0.8, fontSize: 13 }}>
                Athlete Performance Report
              </p>
            </div>
            <div style={{ textAlign: "right", fontSize: 13, opacity: 0.85 }}>
              <div>{reportDate}</div>
              {dateRange && <div>{dateRange}</div>}
            </div>
          </div>
        </div>

        {/* Athlete Info */}
        <div
          style={{
            background: "#f8f9ff",
            borderRadius: 10,
            padding: "16px 24px",
            marginBottom: 24,
            borderLeft: "4px solid #283593",
          }}
        >
          <h2 style={{ fontSize: 20, margin: 0, fontWeight: 700 }}>
            {member.firstName} {member.lastName}
          </h2>
          <p style={{ margin: "4px 0 0", color: "#666", fontSize: 14 }}>
            Sport: <strong>{member.sport}</strong> · Based on{" "}
            <strong>{evaluations.length}</strong> sessions
          </p>
        </div>

        {/* Summary Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
            marginBottom: 28,
          }}
        >
          {[
            {
              label: "Attendance",
              value: `${attendancePct}%`,
              color: attendancePct >= 80 ? "#27ae60" : "#e67e22",
              icon: "📅",
            },
            {
              label: "Avg Score",
              value: `${avgScore}/5`,
              color:
                avgScore >= 4
                  ? "#27ae60"
                  : avgScore >= 3
                  ? "#f1c40f"
                  : "#e74c3c",
              icon: "⭐",
            },
            {
              label: "Sessions",
              value: evaluations.length,
              color: "#283593",
              icon: "🏋️",
            },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                background: "#fff",
                border: `2px solid ${card.color}`,
                borderRadius: 10,
                padding: "16px 20px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 28 }}>{card.icon}</div>
              <div
                style={{ fontSize: 26, fontWeight: 800, color: card.color }}
              >
                {card.value}
              </div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>
                {card.label}
              </div>
            </div>
          ))}
        </div>

        {/* Performance Bars */}
        <div
          style={{
            background: "#f8f9ff",
            borderRadius: 10,
            padding: "20px 24px",
            marginBottom: 24,
          }}
        >
          <h3 style={{ fontSize: 16, marginBottom: 16, fontWeight: 700 }}>
            📊 Average Scores (All Sessions)
          </h3>
          {METRICS.map((m) => (
            <MetricBar
              key={m.key}
              label={m.label}
              value={avg(evaluations, m.key)}
            />
          ))}
        </div>

        {/* Latest Coach Note */}
        {latest?.note && (
          <div
            style={{
              background: "#fffde7",
              border: "1px solid #f9a825",
              borderRadius: 10,
              padding: "16px 20px",
              marginBottom: 24,
            }}
          >
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
              📝 Latest Coach Note
            </h3>
            <p style={{ margin: 0, fontSize: 14, color: "#555" }}>
              "{latest.note}"
            </p>
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            borderTop: "1px solid #eee",
            paddingTop: 14,
            textAlign: "center",
            color: "#aaa",
            fontSize: 12,
          }}
        >
          This report was generated by L'ARENA Management System · Confidential
        </div>
      </div>
    );
  }
);

PerformancePDF.displayName = "PerformancePDF";

export default PerformancePDF;
