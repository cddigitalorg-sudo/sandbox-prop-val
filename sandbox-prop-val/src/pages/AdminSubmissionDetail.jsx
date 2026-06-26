import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import { StampBadge } from "../components/StampBadge";
import { getSubmission, updateSubmission, addSubmissionNote, ApiError } from "../api/client";
import { formatDate } from "../utils/validation";
import { RECOMMENDATION_META } from "../utils/constants";

function KV({ label, value }) {
  return (
    <div className="pv-kv">
      <span className="pv-kv__label">{label}</span>
      <span className="pv-kv__value">{value || "—"}</span>
    </div>
  );
}

export default function AdminSubmissionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [overrideRec, setOverrideRec] = useState("");
  const [overrideNote, setOverrideNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const [newNote, setNewNote] = useState("");
  const [addingNote, setAddingNote] = useState(false);

  function load() {
    setLoading(true);
    setError("");
    getSubmission(id)
      .then((data) => {
        setSubmission(data);
        setOverrideRec(data?.recommendation || "");
      })
      .catch((err) => setError(err instanceof ApiError ? err.message : "Couldn't load this case."))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSaveOverride() {
    setSaving(true);
    setSaveMessage("");
    try {
      await updateSubmission(id, { recommendation: overrideRec, override_note: overrideNote });
      setSaveMessage("Saved.");
      load();
    } catch (err) {
      setSaveMessage(err instanceof ApiError ? err.message : "Couldn't save changes.");
    } finally {
      setSaving(false);
    }
  }

  async function handleAddNote() {
    if (!newNote.trim()) return;
    setAddingNote(true);
    try {
      await addSubmissionNote(id, newNote.trim());
      setNewNote("");
      load();
    } catch (err) {
      setSaveMessage(err instanceof ApiError ? err.message : "Couldn't add note.");
    } finally {
      setAddingNote(false);
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="pv-skeleton" style={{ height: 28, width: 240, marginBottom: 20 }} />
        <div className="pv-skeleton" style={{ height: 200 }} />
      </AdminLayout>
    );
  }

  if (error || !submission) {
    return (
      <AdminLayout>
        <button type="button" className="pv-btn pv-btn--ghost pv-btn--sm" onClick={() => navigate("/admin")}>
          ← Back to submissions
        </button>
        <div className="pv-alert pv-alert--error" style={{ marginTop: 16 }}>
          {error || "This case could not be found."}
        </div>
      </AdminLayout>
    );
  }

  const s = submission;

  return (
    <AdminLayout>
      <button type="button" className="pv-btn pv-btn--ghost pv-btn--sm" onClick={() => navigate("/admin")}>
        ← Back to submissions
      </button>

      <div className="pv-admin__topbar" style={{ marginTop: 14 }}>
        <h1>{s.full_name}</h1>
        <span className="pv-confidence">
          Case {s.case_id || s.id} · Submitted {formatDate(s.created_at)}
        </span>
      </div>

      <div className="pv-detail-grid">
        <div>
          <section className="pv-detail-section">
            <h3>Contact</h3>
            <div className="pv-kv-grid">
              <KV label="Email" value={s.email} />
              <KV label="Phone" value={s.phone} />
              <KV label="Preferred contact" value={s.contact_method} />
              <KV label="Best time" value={s.contact_time} />
            </div>
          </section>

          <section className="pv-detail-section">
            <h3>Property</h3>
            <div className="pv-kv-grid">
              <KV label="Address" value={s.address} />
              <KV label="Parcel/Folio" value={s.parcel} />
              <KV label="Homestead" value={s.homestead} />
              <KV label="Property type" value={s.property_type} />
              <KV label="Living area" value={s.sqft ? `${s.sqft} sq ft` : ""} />
              <KV label="Beds / Baths" value={s.bedrooms || s.bathrooms ? `${s.bedrooms || "—"} / ${s.bathrooms || "—"}` : ""} />
              <KV label="Year built" value={s.year_built} />
              <KV label="Features" value={s.features} />
            </div>
          </section>

          <section className="pv-detail-section">
            <h3>Case theory</h3>
            <KV label="Reasons selected" value={s.case_theories} />
            <div style={{ marginTop: 10 }}>
              <KV label="Explanation" value={s.explanation} />
            </div>
          </section>

          <section className="pv-detail-section">
            <h3>Condition</h3>
            <div className="pv-kv-grid">
              <KV label="Overall condition" value={s.condition} />
              <KV label="Details" value={s.condition_details} />
            </div>
          </section>

          <section className="pv-detail-section">
            <h3>Uploads</h3>
            {Array.isArray(s.uploads) && s.uploads.length > 0 ? (
              <ul className="pv-file-list">
                {s.uploads.map((file) => (
                  <li className="pv-file-row" key={file.id}>
                    <span className="pv-file-row__name">{file.name}</span>
                    <a className="pv-btn pv-btn--ghost pv-btn--sm" href={file.url} target="_blank" rel="noreferrer">
                      View
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "var(--pv-ink-muted)" }}>No documents uploaded.</p>
            )}
          </section>

          {Array.isArray(s.comps) && s.comps.length > 0 && (
            <section className="pv-detail-section">
              <h3>Comps used</h3>
              <div className="pv-table-wrap">
                <table className="pv-table">
                  <thead>
                    <tr>
                      <th>Address</th>
                      <th>Sale date</th>
                      <th>Sale price</th>
                      <th>Sqft</th>
                      <th>Distance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.comps.map((comp, i) => (
                      <tr key={i}>
                        <td>{comp.address}</td>
                        <td className="pv-table__mono">{comp.sale_date}</td>
                        <td className="pv-table__mono">{comp.sale_price}</td>
                        <td className="pv-table__mono">{comp.sqft}</td>
                        <td className="pv-table__mono">{comp.distance_miles} mi</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>

        <div>
          <div className="pv-card pv-sidebar-card">
            <div className="pv-sidebar-card__head">Triage output</div>
            <div className="pv-sidebar-card__body">
              {s.recommendation ? <StampBadge recommendation={s.recommendation} size="sm" /> : (
                <p style={{ color: "var(--pv-ink-muted)" }}>No automated result yet.</p>
              )}
              {s.confidence && (
                <p className="pv-confidence" style={{ textAlign: "center", marginTop: 4 }}>
                  Confidence: {s.confidence}
                </p>
              )}
              {Array.isArray(s.explanation_bullets) && s.explanation_bullets.length > 0 && (
                <ul className="pv-explain-list" style={{ marginTop: 14 }}>
                  {s.explanation_bullets.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="pv-card pv-sidebar-card">
            <div className="pv-sidebar-card__head">Override</div>
            <div className="pv-sidebar-card__body">
              <div className="pv-field">
                <label className="pv-label" htmlFor="override-rec">
                  Recommendation
                </label>
                <select
                  id="override-rec"
                  className="pv-select"
                  value={overrideRec}
                  onChange={(e) => setOverrideRec(e.target.value)}
                >
                  <option value="">— Not set —</option>
                  {Object.entries(RECOMMENDATION_META).map(([key, meta]) => (
                    <option key={key} value={key}>
                      {meta.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="pv-field">
                <label className="pv-label" htmlFor="override-note">
                  Reason for override (optional)
                </label>
                <textarea
                  id="override-note"
                  className="pv-textarea"
                  rows={3}
                  value={overrideNote}
                  onChange={(e) => setOverrideNote(e.target.value)}
                />
              </div>
              {saveMessage && <p className="pv-help">{saveMessage}</p>}
              <button type="button" className="pv-btn pv-btn--primary pv-btn--block" onClick={handleSaveOverride} disabled={saving}>
                {saving ? "Saving…" : "Save override"}
              </button>
            </div>
          </div>

          <div className="pv-card pv-sidebar-card">
            <div className="pv-sidebar-card__head">Internal notes</div>
            <div className="pv-sidebar-card__body">
              {Array.isArray(s.notes) && s.notes.length > 0 ? (
                s.notes.map((note, i) => (
                  <div className="pv-note" key={i}>
                    <div className="pv-note__meta">
                      {note.author || "Admin"} · {formatDate(note.created_at)}
                    </div>
                    {note.text}
                  </div>
                ))
              ) : (
                <p style={{ color: "var(--pv-ink-muted)", fontSize: "0.86rem" }}>No notes yet.</p>
              )}
              <textarea
                className="pv-textarea"
                rows={2}
                placeholder="Add an internal note…"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                style={{ marginTop: 10 }}
              />
              <button
                type="button"
                className="pv-btn pv-btn--ghost pv-btn--sm"
                style={{ marginTop: 8 }}
                onClick={handleAddNote}
                disabled={addingNote || !newNote.trim()}
              >
                {addingNote ? "Adding…" : "Add note"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
