import { Field, ChoiceGroup, TextArea } from "../../components/FormControls";
import { CONDITION_OPTIONS } from "../../utils/constants";

export default function StepCondition({ form, update, errors }) {
  const needsDetail = form.condition === "Needs work" || form.condition === "Major repairs";

  return (
    <div className="pv-fieldset">
      <Field label="Overall condition" required error={errors.condition}>
        <ChoiceGroup
          name="condition"
          value={form.condition}
          onChange={(v) => update({ condition: v })}
          options={CONDITION_OPTIONS}
          error={errors.condition}
        />
      </Field>

      {needsDetail && (
        <Field
          label={`If "${form.condition}," what's going on?`}
          optional
          htmlFor="conditionDetails"
        >
          <TextArea
            id="conditionDetails"
            rows={3}
            placeholder="e.g., roof, foundation, HVAC, water damage, electrical, etc."
            value={form.conditionDetails}
            onChange={(e) => update({ conditionDetails: e.target.value })}
          />
        </Field>
      )}
    </div>
  );
}
