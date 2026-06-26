import { Field, TextArea, TextInput, CheckboxGroup } from "../../components/FormControls";
import { CASE_THEORY_OPTIONS } from "../../utils/constants";

export default function StepCase({ form, update, errors }) {
  const hasOther = form.caseTheories.includes("other");

  return (
    <div className="pv-fieldset">
      <Field label="What changed or what concerns you?" required error={errors.caseTheories}>
        <span className="pv-help" style={{ marginBottom: 4, display: "block" }}>
          Select all that apply.
        </span>
        <CheckboxGroup
          name="caseTheories"
          values={form.caseTheories}
          onChange={(v) => update({ caseTheories: v })}
          options={CASE_THEORY_OPTIONS}
        />
      </Field>

      {hasOther && (
        <Field label="Tell us more" htmlFor="caseOtherText">
          <TextInput
            id="caseOtherText"
            placeholder="What else should we know?"
            value={form.caseOtherText}
            onChange={(e) => update({ caseOtherText: e.target.value })}
          />
        </Field>
      )}

      <Field
        label="Brief explanation (1–3 sentences)"
        optional
        htmlFor="explanation"
        help="e.g., roof is original, interior needs updating, similar homes sold lower."
      >
        <TextArea
          id="explanation"
          rows={3}
          placeholder="e.g., roof is original, interior needs updating, similar homes sold lower."
          value={form.explanation}
          onChange={(e) => update({ explanation: e.target.value })}
        />
      </Field>
    </div>
  );
}
