import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import PageTitle from "../../layouts/PageTitle";
import membersApi from "../../../api/membersApi";
import evaluationsApi from "../../../api/evaluationsApi";
import EvaluationForm from "./elements/EvaluationForm";
import PerformancePDF from "./elements/PerformancePDF";
import ReactApexChart from "react-apexcharts";
import { toast } from "react-toastify";

const METRICS = [
  { key: "performanceScore", label: "Overall", emoji: "⭐" },
  { key: "technique", label: "Technique", emoji: "🥋" },
  { key: "speed", label: "Speed", emoji: "⚡" },
  { key: "strength", label: "Strength", emoji: "💪" },
  { key: "discipline", label: "Discipline", emoji: "🎯" },
  { key: "stamina", label: "Stamina", emoji: "🔥" },
  { key: "teamwork", label: "Teamwork", emoji: "🤝" },
];

const SCORE_COLORS = ["", "#e74c3c", "#e67e22", "#f1c40f", "#2ecc71", "#27ae60"];

const avg = (evals, key) => {
  const valid = evals.filter((e) => e[key] != null && e.attendance !== false);
  if (!valid.length) return 0;
  return parseFloat(
    (valid.reduce((s, e) => s + (e[key] || 0), 0) / valid.length).toFixed(1)
  );
};

const AthletePerformance = () => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [evaluations, setEvaluations] = useState([]);
  const [loadingEvals, setLoadingEvals] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);
  const pdfRef = useRef(null);

  useEffect(() => {
    membersApi.getAll().then((res) => setMembers(res.data));
  }, []);

  const loadEvaluations = useCallback(async () => {
    if (!selectedMember) return;
    setLoadingEvals(true);
    try {
      const res = await evaluationsApi.getByMember(selectedMember._id);
      setEvaluations(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingEvals(false);
    }
  }, [selectedMember]);

  useEffect(() => {
    loadEvaluations();
  }, [loadEvaluations]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this evaluation?")) return;
    try {
      await evaluationsApi.deleteEvaluation(id);
      toast.success("Deleted.");
      loadEvaluations();
    } catch {
      toast.error("Failed to delete.");
    }
  };

  const handleExportPDF = async () => {
    if (!pdfRef.current || !evaluations.length) return;
    setExportingPdf(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).default;
      const canvas = await html2canvas(pdfRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = pdf.internal.pageSize.getWidth();
      const imgW = pageW - 20;
      const imgH = (canvas.height * imgW) / canvas.width;
      pdf.addImage(imgData, "PNG", 10, 10, imgW, imgH);
      pdf.save(
        `${selectedMember.firstName}_${selectedMember.lastName}_Performance.pdf`
      );
    } catch (err) {
      console.error(err);
      toast.error("Failed to export PDF. Make sure jspdf and html2canvas are installed.");
    } finally {
      setExportingPdf(false);
    }
  };

  // --- Chart data ---
  const attended = evaluations.filter((e) => e.attendance !== false);
  const attendancePct =
    evaluations.length > 0
      ? Math.round((attended.length / evaluations.length) * 100)
      : 0;
  const avgScore = avg(evaluations, "performanceScore");

  // Radar chart (latest session averages over all evals)
  const radarSeries = [
    {
      name: "Avg Score",
      data: METRICS.map((m) => avg(evaluations, m.key)),
    },
  ];
  const radarOptions = {
    chart: { type: "radar", toolbar: { show: false } },
    xaxis: { categories: METRICS.map((m) => m.label) },
    yaxis: { min: 0, max: 5, tickAmount: 5 },
    fill: { opacity: 0.25 },
    stroke: { width: 2 },
    markers: { size: 4 },
    colors: ["#283593"],
    plotOptions: {
      radar: { polygons: { strokeColor: "#e0e0e0", fill: { colors: ["#f8f9ff", "#fff"] } } },
    },
    legend: { show: false },
  };

  // Line chart — performanceScore trend
  const trendEvals = [...evaluations].reverse().slice(-10);
  const lineOptions = {
    chart: { type: "line", toolbar: { show: false }, zoom: { enabled: false } },
    stroke: { curve: "smooth", width: 3 },
    colors: ["#283593"],
    xaxis: {
      categories: trendEvals.map((e) =>
        new Date(e.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
      ),
    },
    yaxis: { min: 0, max: 5 },
    markers: { size: 5 },
    grid: { borderColor: "#eee" },
    tooltip: { y: { formatter: (v) => `${v}/5` } },
  };
  const lineSeries = [
    { name: "Performance Score", data: trendEvals.map((e) => e.performanceScore || 0) },
  ];

  return (
    <>
      <PageTitle motherMenu="Dashboard" activeMenu="Athlete Performance" />
      <div className="container-fluid">

        {/* Member Selector */}
        <div className="row mb-4">
          <div className="col-xl-12">
            <div className="card">
              <div className="card-body d-flex align-items-center gap-3 flex-wrap">
                <div style={{ flex: 1, minWidth: 260 }}>
                  <label className="form-label mb-1 fw-semibold">Select Athlete</label>
                  <select
                    className="form-select"
                    value={selectedMember?._id || ""}
                    onChange={(e) => {
                      const m = members.find((x) => x._id === e.target.value);
                      setSelectedMember(m || null);
                      setEvaluations([]);
                    }}
                  >
                    <option value="">— Choose an athlete —</option>
                    {members.map((m) => (
                      <option key={m._id} value={m._id}>
                        {m.firstName} {m.lastName} ({m.sport})
                      </option>
                    ))}
                  </select>
                </div>
                {selectedMember && (
                  <>
                    <button
                      className="btn btn-primary"
                      onClick={() => setShowForm(true)}
                      style={{ marginTop: 22 }}
                    >
                      <i className="fi fi-rr-plus me-2" />
                      Evaluate
                    </button>
                    <button
                      className="btn btn-success"
                      onClick={handleExportPDF}
                      disabled={!evaluations.length || exportingPdf}
                      style={{ marginTop: 22 }}
                    >
                      {exportingPdf ? (
                        <span className="spinner-border spinner-border-sm me-2" />
                      ) : (
                        <i className="fi fi-rr-file-pdf me-2" />
                      )}
                      Export PDF for Parent
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {selectedMember && (
          <>
            {/* Summary Cards */}
            <div className="row mb-4">
              {[
                {
                  title: "Attendance",
                  value: `${attendancePct}%`,
                  sub: `${attended.length}/${evaluations.length} sessions`,
                  color: attendancePct >= 80 ? "success" : "warning",
                  icon: "fi fi-rr-calendar",
                },
                {
                  title: "Avg Performance",
                  value: `${avgScore}/5`,
                  sub: avgScore >= 4 ? "Excellent" : avgScore >= 3 ? "Good" : avgScore >= 2 ? "Fair" : "Needs Work",
                  color: avgScore >= 4 ? "success" : avgScore >= 3 ? "warning" : "danger",
                  icon: "fi fi-rr-star",
                },
                {
                  title: "Total Sessions",
                  value: evaluations.length,
                  sub: "evaluations recorded",
                  color: "primary",
                  icon: "fi fi-rr-diploma",
                },
                {
                  title: "Last Session",
                  value: evaluations[0]
                    ? new Date(evaluations[0].date).toLocaleDateString("en-GB")
                    : "—",
                  sub: evaluations[0]?.attendance === false ? "Absent" : evaluations[0] ? "Present" : "No data",
                  color: "info",
                  icon: "fi fi-rr-clock",
                },
              ].map((card, i) => (
                <div className="col-xl-3 col-sm-6" key={i}>
                  <div className="card">
                    <div className="card-body d-flex align-items-center gap-3">
                      <div className={`bg-${card.color} bg-opacity-10 rounded-circle p-3`}>
                        <i className={`${card.icon} fs-3 text-${card.color}`} />
                      </div>
                      <div>
                        <p className="mb-0 text-muted" style={{ fontSize: 12 }}>
                          {card.title}
                        </p>
                        <h4 className={`mb-0 text-${card.color} fw-bold`}>
                          {card.value}
                        </h4>
                        <small className="text-muted">{card.sub}</small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            {evaluations.length > 0 && (
              <div className="row mb-4">
                <div className="col-xl-5">
                  <div className="card">
                    <div className="card-header border-0 pb-0">
                      <h4 className="card-title">Skills Radar</h4>
                      <small className="text-muted">Average across all sessions</small>
                    </div>
                    <div className="card-body">
                      <ReactApexChart
                        options={radarOptions}
                        series={radarSeries}
                        type="radar"
                        height={300}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-xl-7">
                  <div className="card">
                    <div className="card-header border-0 pb-0">
                      <h4 className="card-title">Performance Trend</h4>
                      <small className="text-muted">Last 10 sessions</small>
                    </div>
                    <div className="card-body">
                      <ReactApexChart
                        options={lineOptions}
                        series={lineSeries}
                        type="line"
                        height={300}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Evaluations History Table */}
            <div className="row">
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-header border-0 pb-0">
                    <h4 className="card-title">Evaluation History</h4>
                  </div>
                  <div className="card-body px-0 pt-2">
                    {loadingEvals ? (
                      <div className="text-center py-4">
                        <div className="spinner-border text-primary" />
                      </div>
                    ) : evaluations.length === 0 ? (
                      <p className="text-center text-muted py-4">
                        No evaluations yet. Click <strong>"Evaluate"</strong> to add the first one.
                      </p>
                    ) : (
                      <div className="table-responsive">
                        <table className="table table-hover mb-0">
                          <thead className="table-light">
                            <tr>
                              <th>Date</th>
                              <th>Attendance</th>
                              {METRICS.map((m) => (
                                <th key={m.key} title={m.label}>
                                  {m.emoji}
                                </th>
                              ))}
                              <th>Note</th>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            {evaluations.map((ev) => (
                              <tr key={ev._id}>
                                <td>
                                  {new Date(ev.date).toLocaleDateString("en-GB")}
                                </td>
                                <td>
                                  <span
                                    className={`badge light border-0 ${ev.attendance !== false ? "badge-success" : "badge-danger"}`}
                                  >
                                    {ev.attendance !== false ? "✅ Present" : "❌ Absent"}
                                  </span>
                                </td>
                                {METRICS.map((m) => (
                                  <td key={m.key}>
                                    {ev.attendance !== false && ev[m.key] != null ? (
                                      <span
                                        style={{
                                          fontWeight: 700,
                                          color: SCORE_COLORS[ev[m.key]] || "#aaa",
                                        }}
                                      >
                                        {ev[m.key]}
                                      </span>
                                    ) : (
                                      <span className="text-muted">—</span>
                                    )}
                                  </td>
                                ))}
                                <td
                                  style={{
                                    maxWidth: 180,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    fontSize: 13,
                                    color: "#666",
                                  }}
                                  title={ev.note}
                                >
                                  {ev.note || "—"}
                                </td>
                                <td>
                                  <button
                                    className="btn btn-danger tp-btn-light btn-sm btn-square"
                                    onClick={() => handleDelete(ev._id)}
                                    title="Delete"
                                  >
                                    <i className="fi fi-rr-trash fs-6" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {!selectedMember && (
          <div className="row">
            <div className="col-xl-12">
              <div className="card">
                <div className="card-body text-center py-5">
                  <i className="fi fi-rr-user-skill-gear" style={{ fontSize: 48, color: "#ccc" }} />
                  <h4 className="mt-3 text-muted">Select an athlete above to view their performance</h4>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Evaluation Form Offcanvas */}
      <EvaluationForm
        show={showForm}
        onHide={() => setShowForm(false)}
        member={selectedMember}
        onSaved={loadEvaluations}
      />

      {/* Hidden PDF Template */}
      <div
        style={{
          position: "absolute",
          top: -9999,
          left: -9999,
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        <PerformancePDF
          ref={pdfRef}
          member={selectedMember}
          evaluations={evaluations}
        />
      </div>
    </>
  );
};

export default AthletePerformance;
