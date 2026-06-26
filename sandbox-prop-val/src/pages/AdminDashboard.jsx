import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { StatusChip } from "../components/StampBadge";
import { getSubmissions, ApiError } from "../api/client";
import { formatDate } from "../utils/validation";
import { RECOMMENDATION_META } from "../utils/constants";

const PAGE_SIZE = 20;

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [page, setPage] = useState(1);

  const [submissions, setSubmissions] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    getSubmissions({ search, recommendation, page, page_size: PAGE_SIZE })
      .then((data) => {
        if (cancelled) return;
        setSubmissions(data?.results || []);
        setTotal(data?.total ?? data?.results?.length ?? 0);
      })
      .catch((err) => {
        if (cancelled) return;
        setSubmissions([]);
        setError(err instanceof ApiError ? err.message : "Couldn't load submissions.");
      })
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [search, recommendation, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <AdminLayout>
      <div className="pv-admin__topbar">
        <h1>Submissions</h1>
      </div>

      <div className="pv-toolbar">
        <input
          className="pv-input pv-toolbar__search"
          placeholder="Search by name, address, or case ID…"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />
        <select
          className="pv-select"
          value={recommendation}
          onChange={(e) => {
            setPage(1);
            setRecommendation(e.target.value);
          }}
        >
          <option value="">All recommendations</option>
          {Object.entries(RECOMMENDATION_META).map(([key, meta]) => (
            <option key={key} value={key}>
              {meta.label}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="pv-alert pv-alert--error">{error}</div>}

      <div className="pv-table-wrap">
        <table className="pv-table">
          <thead>
            <tr>
              <th>Case</th>
              <th>Name</th>
              <th>Address</th>
              <th>Submitted</th>
              <th>Recommendation</th>
              <th>Confidence</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 7 }).map((__, j) => (
                    <td key={j}>
                      <div className="pv-skeleton" style={{ height: 14, width: "80%" }} />
                    </td>
                  ))}
                </tr>
              ))}

            {!loading && submissions.length === 0 && !error && (
              <tr>
                <td colSpan={7}>
                  <div className="pv-table__empty">No submissions match these filters yet.</div>
                </td>
              </tr>
            )}

            {!loading &&
              submissions.map((s) => (
                <tr key={s.id} onClick={() => navigate(`/admin/submissions/${s.id}`)}>
                  <td className="pv-table__mono">{s.case_id || s.id}</td>
                  <td>{s.full_name}</td>
                  <td>{s.address}</td>
                  <td className="pv-table__mono">{formatDate(s.created_at)}</td>
                  <td>
                    <StatusChip recommendation={s.recommendation} />
                  </td>
                  <td className="pv-confidence">{s.confidence || "—"}</td>
                  <td>{s.status || "New"}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {!loading && total > PAGE_SIZE && (
        <div className="pv-pagination">
          <button
            type="button"
            className="pv-btn pv-btn--ghost pv-btn--sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className="pv-btn pv-btn--ghost pv-btn--sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </AdminLayout>
  );
}
