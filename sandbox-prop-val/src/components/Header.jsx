import { Link } from "react-router-dom";
import { FIRM_NAME, SUPPORT_PHONE, SUPPORT_PHONE_TEL } from "../utils/constants";

export default function Header() {
  return (
    <header className="pv-header">
      <div className="pv-header__inner">
        <Link to="/" className="pv-brand">
          <span className="pv-brand__mark">◆</span> {FIRM_NAME}
        </Link>
        <a className="pv-header__phone" href={`tel:${SUPPORT_PHONE_TEL}`}>
          {SUPPORT_PHONE}
        </a>
      </div>
    </header>
  );
}
