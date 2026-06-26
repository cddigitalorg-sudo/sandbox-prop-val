// Shared option lists + defaults, pulled directly from the intake form spec
// (Sections A–G) and the Phase 1 triage rules document.

export const CONTACT_METHODS = ["Email", "Text", "Phone"];

export const CONTACT_TIMES = ["Morning", "Afternoon", "Evening"];

export const HOMESTEAD_OPTIONS = ["Yes", "No", "Unsure"];

export const PROPERTY_TYPES = [
  "Single-family home",
  "Condo",
  "Townhome",
  "Duplex–Fourplex",
  "Vacant land",
  "Other",
];

export const BEDROOM_OPTIONS = Array.from({ length: 11 }, (_, i) => String(i)); // 0–10

export const BATHROOM_OPTIONS = ["1", "1.5", "2", "2.5", "3", "3.5", "4+"];

export const SPECIAL_FEATURES = [
  "Pool",
  "Waterfront",
  "Garage",
  "Corner lot",
  "Gated/HOA",
  "Historic district",
  "Other",
];

export const CASE_THEORY_OPTIONS = [
  { id: "value_increase", label: "My assessed/just value increased significantly" },
  { id: "comps_lower", label: "Comparable homes are selling for less" },
  { id: "repairs_needed", label: "My home needs repairs/has condition issues" },
  { id: "record_incorrect", label: "The county record is incorrect (sqft/bed/bath/condition)" },
  { id: "other", label: "Other" },
];

export const CONDITION_OPTIONS = ["Excellent", "Good", "Average", "Needs work", "Major repairs"];

export const ACCEPTED_UPLOAD_TYPES = ".pdf,.jpg,.jpeg,.png";

export const ACKNOWLEDGMENTS = [
  {
    id: "ack_preliminary",
    label:
      "I understand this review is a preliminary triage, not a formal appraisal, and does not guarantee a reduction or outcome.",
  },
  {
    id: "ack_authorized",
    label: "I confirm I'm authorized to request a review for this property (owner or authorized agent).",
  },
  {
    id: "ack_privacy",
    label: "I agree to the Privacy Policy and Terms.",
  },
  {
    id: "ack_consent",
    label: "I consent to receive communications about this request by email/text/phone.",
  },
];

// Recommendation states used throughout admin + confirmation UI.
export const RECOMMENDATIONS = {
  PROCEED: "proceed",
  REVIEW: "needs_human_review",
  NOT_RECOMMENDED: "not_recommended",
};

export const RECOMMENDATION_META = {
  [RECOMMENDATIONS.PROCEED]: {
    label: "Proceed",
    stampSub: "Informal review recommended",
    chipClass: "pv-chip--proceed",
    stampClass: "pv-stamp--proceed",
  },
  [RECOMMENDATIONS.REVIEW]: {
    label: "Needs Human Review",
    stampSub: "Attorney review suggested",
    chipClass: "pv-chip--review",
    stampClass: "pv-stamp--review",
  },
  [RECOMMENDATIONS.NOT_RECOMMENDED]: {
    label: "Not Recommended",
    stampSub: "Not recommended for now",
    chipClass: "pv-chip--no",
    stampClass: "pv-stamp--no",
  },
};

export const CONFIDENCE_LEVELS = ["High", "Medium", "Low"];

// Phase 1 admin-configurable triage defaults (Section 3 of the spec).
// Used to pre-fill the Admin Settings screen and as a local fallback if the
// settings endpoint hasn't been wired up yet.
export const DEFAULT_TRIAGE_SETTINGS = {
  singleFamily: {
    radiusMiles: 1.0,
    radiusFallbackMiles: 1.5,
    recencyMonths: 12,
    recencyFallbackMonths: 18,
    minComps: 3,
    idealComps: 5,
    sqftBandMin: 80,
    sqftBandMax: 125,
    bedBathTolerance: 1,
    yearBuiltTolerance: 15,
    excludeDistressed: true,
  },
  condo: {
    radiusMiles: 0.5,
    recencyMonthsMin: 12,
    recencyMonthsMax: 18,
    minComps: 3,
    sqftBandMin: 85,
    sqftBandMax: 115,
    excludeDistressed: true,
  },
  thresholds: {
    proceedMinComps: 4,
    proceedDeltaPct: 10,
    reviewDeltaPctLow: 6,
    reviewDeltaPctHigh: 10,
    notRecommendedDeltaPct: 6,
    minCompsFloor: 2,
  },
};

export const SUPPORT_PHONE = import.meta.env.VITE_SUPPORT_PHONE || "(904) 624-1001";
export const SUPPORT_PHONE_TEL = import.meta.env.VITE_SUPPORT_PHONE_TEL || "+19046241001";
export const FIRM_NAME = import.meta.env.VITE_FIRM_NAME || "Duval Property Value Review";
