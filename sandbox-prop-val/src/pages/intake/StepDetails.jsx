import { Field, TextInput, SelectInput, CheckboxGroup } from "../../components/FormControls";
import { BEDROOM_OPTIONS, BATHROOM_OPTIONS, SPECIAL_FEATURES } from "../../utils/constants";

export default function StepDetails({ form, update }) {
  return (
    <div className="pv-fieldset">
      <Field label="Approx. living area (sq ft)" optional htmlFor="sqft">
        <TextInput
          id="sqft"
          inputMode="numeric"
          placeholder="e.g., 1,850"
          value={form.sqft}
          onChange={(e) => update({ sqft: e.target.value })}
        />
      </Field>

      <div className="pv-field-row">
        <Field label="Bedrooms" optional htmlFor="bedrooms">
          <SelectInput
            id="bedrooms"
            placeholder="Select"
            options={BEDROOM_OPTIONS}
            value={form.bedrooms}
            onChange={(e) => update({ bedrooms: e.target.value })}
          />
        </Field>
        <Field label="Bathrooms" optional htmlFor="bathrooms">
          <SelectInput
            id="bathrooms"
            placeholder="Select"
            options={BATHROOM_OPTIONS}
            value={form.bathrooms}
            onChange={(e) => update({ bathrooms: e.target.value })}
          />
        </Field>
      </div>

      <Field label="Year built" optional htmlFor="yearBuilt">
        <TextInput
          id="yearBuilt"
          inputMode="numeric"
          placeholder="e.g., 1989"
          value={form.yearBuilt}
          onChange={(e) => update({ yearBuilt: e.target.value })}
        />
      </Field>

      <Field label="Special features" optional>
        <CheckboxGroup
          name="features"
          values={form.features}
          onChange={(v) => update({ features: v })}
          options={SPECIAL_FEATURES}
          columns
        />
      </Field>
    </div>
  );
}
