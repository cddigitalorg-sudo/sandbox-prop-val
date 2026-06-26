import { Field, TextInput, ChoiceGroup } from "../../components/FormControls";
import { CONTACT_METHODS, CONTACT_TIMES } from "../../utils/constants";
import { formatPhoneInput } from "../../utils/validation";

export default function StepContact({ form, update, errors }) {
  return (
    <div className="pv-fieldset">
      <Field label="Full Name" required error={errors.fullName} htmlFor="fullName">
        <TextInput
          id="fullName"
          placeholder="First Last"
          value={form.fullName}
          error={errors.fullName}
          onChange={(e) => update({ fullName: e.target.value })}
        />
      </Field>

      <Field label="Email" required error={errors.email} htmlFor="email">
        <TextInput
          id="email"
          type="email"
          placeholder="you@email.com"
          value={form.email}
          error={errors.email}
          onChange={(e) => update({ email: e.target.value })}
        />
      </Field>

      <Field label="Mobile Phone" required error={errors.phone} htmlFor="phone">
        <TextInput
          id="phone"
          type="tel"
          placeholder="(904) 555-1234"
          value={form.phone}
          error={errors.phone}
          onChange={(e) => update({ phone: formatPhoneInput(e.target.value) })}
        />
      </Field>

      <Field label="Preferred Contact Method" required error={errors.contactMethod}>
        <ChoiceGroup
          name="contactMethod"
          value={form.contactMethod}
          onChange={(v) => update({ contactMethod: v })}
          options={CONTACT_METHODS}
          error={errors.contactMethod}
        />
      </Field>

      <Field label="Best time to reach you" optional>
        <ChoiceGroup
          name="contactTime"
          value={form.contactTime}
          onChange={(v) => update({ contactTime: v })}
          options={CONTACT_TIMES}
        />
      </Field>
    </div>
  );
}
