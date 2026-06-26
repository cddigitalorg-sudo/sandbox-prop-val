import { RECOMMENDATION_META } from "../utils/constants";

/** Large rotating "stamp" used on the confirmation + admin detail pages to
 * present the triage recommendation — the page's signature visual. */
export function StampBadge({ recommendation, size = "lg" }) {
  const meta = RECOMMENDATION_META[recommendation];
  if (!meta) return null;
  return (
    <div className="pv-stamp-wrap">
      <div
        className={`pv-stamp ${meta.stampClass}`}
        style={size === "sm" ? { width: 120, height: 120, padding: 8 } : undefined}
      >
        <div>
          <div className="pv-stamp__title" style={size === "sm" ? { fontSize: "0.82rem" } : undefined}>
            {meta.label}
          </div>
          {size !== "sm" && <div className="pv-stamp__sub">{meta.stampSub}</div>}
        </div>
      </div>
    </div>
  );
}

/** Flat chip used in tables/lists. */
export function StatusChip({ recommendation }) {
  const meta = RECOMMENDATION_META[recommendation];
  if (!meta) return <span className="pv-chip pv-chip--neutral">Pending</span>;
  return <span className={`pv-chip ${meta.chipClass}`}>{meta.label}</span>;
}
