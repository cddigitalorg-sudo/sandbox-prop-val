// Generic, presentational form-field building blocks shared by the intake
// form. Kept dependency-free (no form library) since the form, while long,
// only needs straightforward controlled inputs + step-level validation.

export function Field({ label, required, optional, help, error, children, htmlFor }) {
  return (
    <div className="pv-field">
      {label && (
        <label className="pv-label" htmlFor={htmlFor}>
          {label}
          {required && <span className="pv-label__required">*</span>}
          {optional && <span className="pv-label__optional">Optional</span>}
        </label>
      )}
      {children}
      {help && !error && <span className="pv-help">{help}</span>}
      {error && <span className="pv-error">{error}</span>}
    </div>
  );
}

export function TextInput({ id, error, className = "", ...props }) {
  return (
    <input
      id={id}
      className={`pv-input ${error ? "pv-input--error" : ""} ${className}`}
      {...props}
    />
  );
}

export function TextArea({ id, error, className = "", ...props }) {
  return (
    <textarea
      id={id}
      className={`pv-textarea ${error ? "pv-textarea--error" : ""} ${className}`}
      {...props}
    />
  );
}

export function SelectInput({ id, error, options, placeholder, className = "", ...props }) {
  return (
    <select id={id} className={`pv-select ${error ? "pv-select--error" : ""} ${className}`} {...props}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

/** Single-select pill group rendered as styled radio buttons. */
export function ChoiceGroup({ name, value, onChange, options, error }) {
  return (
    <div className="pv-choice-group" role="radiogroup">
      {options.map((opt) => {
        const optValue = typeof opt === "string" ? opt : opt.value;
        const optLabel = typeof opt === "string" ? opt : opt.label;
        const id = `${name}-${optValue}`;
        return (
          <div className="pv-choice" key={optValue}>
            <input
              type="radio"
              id={id}
              name={name}
              value={optValue}
              checked={value === optValue}
              onChange={() => onChange(optValue)}
            />
            <label className="pv-choice__label" htmlFor={id}>
              {optLabel}
            </label>
          </div>
        );
      })}
      {error && <span className="pv-error">{error}</span>}
    </div>
  );
}

/** Multi-select checkbox list (plain rows, e.g. case theory / features). */
export function CheckboxGroup({ name, values, onChange, options, columns }) {
  const toggle = (id) => {
    if (values.includes(id)) onChange(values.filter((v) => v !== id));
    else onChange([...values, id]);
  };
  return (
    <div className={columns ? "pv-feature-grid" : "pv-checkbox-list"}>
      {options.map((opt) => {
        const optId = typeof opt === "string" ? opt : opt.id;
        const optLabel = typeof opt === "string" ? opt : opt.label;
        return (
          <label className="pv-checkbox" key={optId}>
            <input
              type="checkbox"
              name={name}
              checked={values.includes(optId)}
              onChange={() => toggle(optId)}
            />
            <span>{optLabel}</span>
          </label>
        );
      })}
    </div>
  );
}

/** A single required acknowledgment checkbox (Section G styling). */
export function AckCheckbox({ id, checked, onChange, label, error }) {
  return (
    <label className={`pv-checkbox pv-checkbox--ack ${error ? "pv-checkbox--error" : ""}`} htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
