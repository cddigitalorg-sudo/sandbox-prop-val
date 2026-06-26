import { FIRM_NAME } from "../utils/constants";

export default function Footer() {
  return (
    <footer className="pv-footer">
      <div className="pv-footer__inner">
        <span>
          © {new Date().getFullYear()} {FIRM_NAME}. Serving Duval County, Florida.
        </span>
        <span>
          This service provides a preliminary triage only and is not a formal appraisal or legal advice.
        </span>
      </div>
    </footer>
  );
}
