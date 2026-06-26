import { Field, TextInput, SelectInput, ChoiceGroup } from "../../components/FormControls";
import { HOMESTEAD_OPTIONS, PROPERTY_TYPES } from "../../utils/constants";

export default function StepProperty({ form, update, errors }) {
  return (
    <div className="pv-fieldset">
      <Field label="Property Address (Duval County)" required error={errors.address} htmlFor="address">
        <TextInput
          id="address"
          placeholder="123 Main St, Jacksonville, FL 322xx"
          value={form.address}
          error={errors.address}
          onChange={(e) => update({ address: e.target.value })}
        />
        {!errors.address && <span className="pv-help">Start typing and select your address.</span>}
      </Field>

      <Field label="Parcel/Folio Number" optional htmlFor="parcel">
        <TextInput
          id="parcel"
          placeholder="e.g., 012345-6789"
          value={form.parcel}
          onChange={(e) => update({ parcel: e.target.value })}
        />
        <span className="pv-help">If you have it, add it. If not, that's okay.</span>
      </Field>

      <Field label="Is this your homestead (primary residence)?" required error={errors.homestead}>
        <ChoiceGroup
          name="homestead"
          value={form.homestead}
          onChange={(v) => update({ homestead: v })}
          options={HOMESTEAD_OPTIONS}
          error={errors.homestead}
        />
        {!errors.homestead && (
          <span className="pv-help">Homestead status can affect exemptions and strategy.</span>
        )}
      </Field>

      <Field label="Property type" required error={errors.propertyType} htmlFor="propertyType">
        <SelectInput
          id="propertyType"
          placeholder="Select property type"
          options={PROPERTY_TYPES}
          value={form.propertyType}
          error={errors.propertyType}
          onChange={(e) => update({ propertyType: e.target.value })}
        />
      </Field>
    </div>
  );
}
