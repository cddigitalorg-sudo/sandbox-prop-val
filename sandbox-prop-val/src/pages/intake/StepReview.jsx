import { AckCheckbox } from "../../components/FormControls";
import { ACKNOWLEDGMENTS } from "../../utils/constants";

function SummaryRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="pv-kv">
      <span className="pv-kv__label">{label}</span>
      <span className="pv-kv__value">{value}</span>
    </div>
  );
}

export default function StepReview({ form, update, errors, onSubmit, submitting, submitError }) {
  return (
    <div className="pv-fieldset">
      <div className="pv-card pv-card--pad" style={{ marginBottom: 4 }}>
        <h3 style={{ fontSize: "1.02rem", marginBottom: 14 }}>Quick recap</h3>
        <div className="pv-kv-grid">
          <SummaryRow label="Name" value={form.fullName} />
          <SummaryRow label="Contact" value={form.email} />
          <SummaryRow label="Address" value={form.address} />
          <SummaryRow label="Property type" value={form.propertyType} />
          <SummaryRow label="Condition" value={form.condition} />
          <SummaryRow label="Documents attached" value={form.files.length ? `${form.files.length} file(s)` : ""} />
        </div>
      </div>

      <div className="pv-checkbox-list">
        {ACKNOWLEDGMENTS.map((ack) => (
          <AckCheckbox
            key={ack.id}
            id={ack.id}
            label={ack.label}
            checked={Boolean(form.acks[ack.id])}
            onChange={(checked) => update({ acks: { ...form.acks, [ack.id]: checked } })}
            error={Boolean(errors.acks)}
          />
        ))}
        {errors.acks && <span className="pv-error">{errors.acks}</span>}
      </div>

      {submitError && <div className="pv-form-banner">{submitError}</div>}

      <button type="button" className="pv-btn pv-btn--primary pv-btn--block" onClick={onSubmit} disabled={submitting}>
        {submitting && <span className="pv-spinner" />}
        {submitting ? "Submitting…" : "Get My Recommendation"}
      </button>
    </div>
  );
}
