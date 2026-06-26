const STEPS = [
  { letter: "A", label: "Contact" },
  { letter: "B", label: "Property" },
  { letter: "C", label: "Details" },
  { letter: "D", label: "Your case" },
  { letter: "E", label: "Condition" },
  { letter: "F", label: "Uploads" },
  { letter: "G", label: "Review & submit" },
];

export { STEPS };

function StepItem({ step, index, currentIndex }) {
  const state = index < currentIndex ? "done" : index === currentIndex ? "active" : "";
  return (
    <div className={`pv-stepper__item ${state ? `pv-stepper__item--${state}` : ""}`}>
      <span className="pv-stepper__tab">{state === "done" ? "✓" : step.letter}</span>
      <span>{step.label}</span>
    </div>
  );
}

export default function ProgressStepper({ currentIndex, mobile = false }) {
  return (
    <nav className={`pv-stepper ${mobile ? "pv-stepper--mobile" : ""}`} aria-label="Form progress">
      {STEPS.map((step, i) => (
        <StepItem step={step} index={i} currentIndex={currentIndex} key={step.letter} />
      ))}
    </nav>
  );
}
