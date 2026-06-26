import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProgressStepper, { STEPS } from "../components/ProgressStepper";
import { INITIAL_FORM, validateStep, buildIntakeFormData } from "../utils/intakeValidation";
import { submitIntake, ApiError } from "../api/client";

import StepContact from "./intake/StepContact";
import StepProperty from "./intake/StepProperty";
import StepDetails from "./intake/StepDetails";
import StepCase from "./intake/StepCase";
import StepCondition from "./intake/StepCondition";
import StepUploads from "./intake/StepUploads";
import StepReview from "./intake/StepReview";

const STEP_COMPONENTS = [StepContact, StepProperty, StepDetails, StepCase, StepCondition, StepUploads, StepReview];

export default function IntakeForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const progressPct = useMemo(() => Math.round(((step + 1) / STEPS.length) * 100), [step]);
  const StepComponent = STEP_COMPONENTS[step];
  const isLastStep = step === STEPS.length - 1;

  function goNext() {
    const stepErrors = validateStep(step, form);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit() {
    const stepErrors = validateStep(6, form);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");
    try {
      const payload = buildIntakeFormData(form);
      const result = await submitIntake(payload);
      navigate("/review/confirmation", {
        state: {
          caseId: result?.case_id,
          recommendation: result?.recommendation,
          confidence: result?.confidence,
          explanation: result?.explanation,
          fullName: form.fullName,
        },
      });
    } catch (err) {
      setSubmitError(
        err instanceof ApiError
          ? err.message
          : "Something went wrong submitting your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pv-form-page">
      <div className="pv-form-head">
        <span className="pv-form-head__kicker">Fast Triage Intake</span>
        <h1 style={{ fontSize: "1.8rem", margin: "6px 0 0" }}>Property Value Review</h1>
      </div>

      <ProgressStepper currentIndex={step} mobile />

      <div className="pv-form-layout">
        <ProgressStepper currentIndex={step} />

        <div>
          <div className="pv-progress-bar">
            <div className="pv-progress-bar__fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="pv-section-title">
            <span className="pv-section-title__letter">{STEPS[step].letter}</span>
            <h2>{sectionTitle(step)}</h2>
          </div>
          {sectionHelp(step) && <p className="pv-section-help">{sectionHelp(step)}</p>}

          <StepComponent
            form={form}
            update={update}
            errors={errors}
            onSubmit={handleSubmit}
            submitting={submitting}
            submitError={submitError}
          />

          {!isLastStep && (
            <div className="pv-form-nav">
              <button type="button" className="pv-btn pv-btn--ghost" onClick={goBack} disabled={step === 0}>
                Back
              </button>
              <button type="button" className="pv-btn pv-btn--primary" onClick={goNext}>
                Continue
              </button>
            </div>
          )}
          {isLastStep && (
            <div className="pv-form-nav" style={{ justifyContent: "flex-start" }}>
              <button type="button" className="pv-btn pv-btn--ghost" onClick={goBack} disabled={submitting}>
                Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function sectionTitle(step) {
  return [
    "Contact info",
    "Property information",
    "Basic details",
    "Why you think the value is too high",
    "Condition",
    "Uploads",
    "Review & submit",
  ][step];
}

function sectionHelp(step) {
  return [
    "",
    "",
    "Helps match accurate comps.",
    "Your case theory.",
    "This matters a lot.",
    "Optional, but can strengthen your review.",
    "",
  ][step];
}
