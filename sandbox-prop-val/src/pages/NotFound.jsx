import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="pv-notfound">
      <span className="pv-notfound__code">404 / Record not found</span>
      <h1>We couldn't find that page.</h1>
      <p style={{ color: "var(--pv-ink-muted)", maxWidth: "40ch" }}>
        The page you're looking for may have moved. Try heading back to the homepage.
      </p>
      <Link to="/" className="pv-btn pv-btn--primary" style={{ marginTop: 16 }}>
        Back to home
      </Link>
    </div>
  );
}
