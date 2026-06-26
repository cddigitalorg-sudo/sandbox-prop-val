import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = [
  { to: "/admin", label: "Submissions", end: true },
  { to: "/admin/settings", label: "Triage settings", end: false },
];

export default function AdminLayout({ children }) {
  const { admin, signOut } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleSignOut() {
    signOut();
    navigate("/admin/login");
  }

  return (
    <div className="pv-admin">
      <aside className={`pv-admin__sidebar ${sidebarOpen ? "pv-admin__sidebar--open" : ""}`}>
        <div className="pv-admin__brand">Duval PVR · Admin</div>
        <nav className="pv-admin__nav">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `pv-admin__nav-link ${isActive ? "pv-admin__nav-link--active" : ""}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="pv-admin__nav-spacer" />
        <div className="pv-admin__user">
          {admin?.email && <div>{admin.email}</div>}
          <button type="button" className="pv-btn pv-btn--ghost pv-btn--sm" style={{ marginTop: 10 }} onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="pv-admin__overlay" onClick={() => setSidebarOpen(false)} />}

      <button
        type="button"
        className="pv-admin__menu-btn"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open menu"
      >
        ☰
      </button>

      <main className="pv-admin__main">{children}</main>
    </div>
  );
}
