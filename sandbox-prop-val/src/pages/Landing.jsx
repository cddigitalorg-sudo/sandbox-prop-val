import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <>
      <section className="pv-hero">
        <div className="pv-hero__inner">
          <div>
            <span className="pv-eyebrow">Duval County · Fast Triage</span>
            <h1>See if your property value challenge is worth pursuing.</h1>
            <p className="pv-hero__sub">
              Answer a few questions about your home and we'll run a quick comp check against recent
              Duval County sales — then tell you straight: proceed, get a human to look closer, or hold off
              for now.
            </p>
            <p className="pv-hero__note">
              This is a preliminary triage, not a formal appraisal, and it doesn't guarantee a reduction or
              outcome.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link to="/review" className="pv-btn pv-btn--primary">
                Start My Review
              </Link>
              <a href="#how-it-works" className="pv-btn pv-btn--ghost">
                How it works
              </a>
            </div>
          </div>

          <div className="pv-hero__panel pv-plat">
            <h3>Takes about 5 minutes</h3>
            <ul className="pv-hero__list">
              <li>
                <span className="pv-hero__index">01</span>
                <span>
                  <strong>Tell us about the property.</strong> Address, basic details, and what's changed.
                </span>
              </li>
              <li>
                <span className="pv-hero__index">02</span>
                <span>
                  <strong>We pull comparable sales.</strong> Recent, nearby, similar homes — the same way an
                  informal review would.
                </span>
              </li>
              <li>
                <span className="pv-hero__index">03</span>
                <span>
                  <strong>You get a clear recommendation.</strong> Proceed, needs a closer look, or not
                  recommended right now — with the "why" spelled out.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pv-section" id="how-it-works">
        <div className="pv-section__head">
          <span className="pv-eyebrow" style={{ justifyContent: "center" }}>
            What you'll get
          </span>
          <h2>A straight answer, not a sales pitch.</h2>
        </div>
        <div className="pv-grid-3">
          <div className="pv-info-card">
            <span className="pv-info-card__num">01 — Recommendation</span>
            <h4>Proceed, review, or not yet</h4>
            <p>
              A clear, three-state call based on comps near your address, not a generic "you might be
              overpaying" guess.
            </p>
          </div>
          <div className="pv-info-card">
            <span className="pv-info-card__num">02 — The "why"</span>
            <h4>A short, plain-English explanation</h4>
            <p>
              How many comps we found, the estimated value range, and how that compares to your county
              value.
            </p>
          </div>
          <div className="pv-info-card">
            <span className="pv-info-card__num">03 — Next steps</span>
            <h4>What to do if it's worth pursuing</h4>
            <p>If moving forward makes sense, we'll lay out exactly what happens next.</p>
          </div>
        </div>
      </section>

      <section className="pv-section pv-section--alt">
        <div className="pv-cta-band">
          <h2>Ready to see where you stand?</h2>
          <p style={{ color: "var(--pv-ink-muted)", maxWidth: "48ch", margin: "0 auto 22px" }}>
            No cost to find out, and no obligation to move forward.
          </p>
          <Link to="/review" className="pv-btn pv-btn--brass">
            Get My Recommendation
          </Link>
        </div>
      </section>
    </>
  );
}
