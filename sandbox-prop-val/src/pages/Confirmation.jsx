import { Link, useLocation, Navigate } from "react-router-dom";
import { StampBadge } from "../components/StampBadge";
import { RECOMMENDATION_META, SUPPORT_PHONE, SUPPORT_PHONE_TEL } from "../utils/constants";

export default function Confirmation() {
  const location = useLocation();
  const state = location.state;

  // Guard against someone landing here directly without submitting.
  if (!state) {
    return <Navigate to="/review" replace />;
  }

  const { caseId, recommendation, confidence, explanation, fullName } = state;
  const hasResult = recommendation && RECOMMENDATION_META[recommendation];

  return (
    <div className="pv-confirm">
      <h1>Thank you{fullName ? `, ${fullName.split(" ")[0]}` : ""} — we received your request.</h1>
      {caseId && (
        <p className="pv-confirm__case">
          Case reference: <strong>{caseId}</strong>
        </p>
      )}

      {hasResult ? (
        <>
          <StampBadge recommendation={recommendation} />
          {confidence && <p className="pv-confidence" style={{ textAlign: "center" }}>Confidence: {confidence}</p>}
        </>
      ) : (
        <p>We're running a quick review and comp check. You'll receive:</p>
      )}

      <div className="pv-card pv-card--pad">
        {explanation ? (
          <ul className="pv-confirm-list">
            {(Array.isArray(explanation) ? explanation : [explanation]).map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        ) : (
          <ul className="pv-confirm-list">
            <li>A recommendation (Proceed / Needs human review / Not recommended)</li>
            <li>A short explanation of the "why"</li>
            <li>Next steps (if moving forward)</li>
          </ul>
        )}
      </div>

      <p className="pv-urgent-note">
        If you have urgent deadline concerns, call/text:{" "}
        <a href={`tel:${SUPPORT_PHONE_TEL}`}>{SUPPORT_PHONE}</a>
      </p>

      <p style={{ marginTop: 24 }}>
        <Link to="/" className="pv-btn pv-btn--ghost">
          Back to home
        </Link>
      </p>
    </div>
  );
}
