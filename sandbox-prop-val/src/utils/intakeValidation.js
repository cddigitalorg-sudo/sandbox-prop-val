import { isRequired, isValidEmail, isValidPhone } from "./validation";

/** Returns an errors object for the given step index (0-based, A=0..G=6).
 * Empty object means the step is valid and the wizard can advance. */
export function validateStep(stepIndex, form) {
  const errors = {};

  if (stepIndex === 0) {
    // Section A — Contact
    if (!isRequired(form.fullName)) errors.fullName = "Please enter your full name.";
    if (!isRequired(form.email)) errors.email = "Please enter your email.";
    else if (!isValidEmail(form.email)) errors.email = "That email doesn't look right.";
    if (!isRequired(form.phone)) errors.phone = "Please enter a mobile phone number.";
    else if (!isValidPhone(form.phone)) errors.phone = "Please enter a 10-digit phone number.";
    if (!isRequired(form.contactMethod)) errors.contactMethod = "Please choose a preferred contact method.";
  }

  if (stepIndex === 1) {
    // Section B — Property information
    if (!isRequired(form.address)) errors.address = "Please enter the property address.";
    if (!isRequired(form.homestead)) errors.homestead = "Please let us know the homestead status.";
    if (!isRequired(form.propertyType)) errors.propertyType = "Please choose a property type.";
  }

  // Section C — Basic details: all optional, nothing to validate.

  if (stepIndex === 3) {
    // Section D — Case theory
    if (!isRequired(form.caseTheories)) {
      errors.caseTheories = "Select at least one reason so we know what to look for.";
    }
  }

  if (stepIndex === 4) {
    // Section E — Condition
    if (!isRequired(form.condition)) errors.condition = "Please choose the overall condition.";
  }

  // Section F — Uploads: optional, nothing to validate.

  if (stepIndex === 6) {
    // Section G — Acknowledgments
    const required = ["ack_preliminary", "ack_authorized", "ack_privacy", "ack_consent"];
    const missing = required.some((key) => !form.acks[key]);
    if (missing) errors.acks = "Please check all four boxes to submit your request.";
  }

  return errors;
}

export const INITIAL_FORM = {
  // Section A
  fullName: "",
  email: "",
  phone: "",
  contactMethod: "",
  contactTime: "",
  // Section B
  address: "",
  parcel: "",
  homestead: "",
  propertyType: "",
  // Section C
  sqft: "",
  bedrooms: "",
  bathrooms: "",
  yearBuilt: "",
  features: [],
  // Section D
  caseTheories: [],
  caseOtherText: "",
  explanation: "",
  // Section E
  condition: "",
  conditionDetails: "",
  // Section F
  files: [],
  // Section G
  acks: {
    ack_preliminary: false,
    ack_authorized: false,
    ack_privacy: false,
    ack_consent: false,
  },
};

/** Builds a multipart FormData payload matching the backend /intake contract. */
export function buildIntakeFormData(form) {
  const fd = new FormData();
  const fields = {
    full_name: form.fullName,
    email: form.email,
    phone: form.phone,
    contact_method: form.contactMethod,
    contact_time: form.contactTime,
    address: form.address,
    parcel: form.parcel,
    homestead: form.homestead,
    property_type: form.propertyType,
    sqft: form.sqft,
    bedrooms: form.bedrooms,
    bathrooms: form.bathrooms,
    year_built: form.yearBuilt,
    features: form.features.join(","),
    case_theories: form.caseTheories.join(","),
    case_other_text: form.caseOtherText,
    explanation: form.explanation,
    condition: form.condition,
    condition_details: form.conditionDetails,
    ack_preliminary: form.acks.ack_preliminary,
    ack_authorized: form.acks.ack_authorized,
    ack_privacy: form.acks.ack_privacy,
    ack_consent: form.acks.ack_consent,
  };

  Object.entries(fields).forEach(([key, value]) => fd.append(key, value ?? ""));
  form.files.forEach((file) => fd.append("uploads[]", file));

  return fd;
}
