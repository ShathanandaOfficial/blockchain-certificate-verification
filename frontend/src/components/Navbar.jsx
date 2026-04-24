import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/verify", label: "Verify" },
  { href: "/issue", label: "Issue" },
  { href: "/admin", label: "Admin" },
];

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(7,10,15,0.85)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid var(--border)",
    padding: "0 2rem",
  },
  inner: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "64px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontFamily: "var(--font-mono)",
    fontWeight: 700,
    fontSize: "1.1rem",
    color: "var(--accent)",
  },
  links: {
    display: "flex",
    gap: "0.25rem",
  },
  link: (active) => ({
    padding: "6px 16px",
    borderRadius: "var(--radius)",
    fontSize: "0.875rem",
    fontWeight: 600,
    color: active ? "var(--accent)" : "var(--text2)",
    background: active ? "rgba(0,255,136,0.08)" : "transparent",
    border: active ? "1px solid rgba(0,255,136,0.2)" : "1px solid transparent",
    cursor: "pointer",
    transition: "all var(--transition)",
  }),
  dot: {
    width: "8px", height: "8px",
    borderRadius: "50%",
    background: "var(--accent)",
    boxShadow: "0 0 8px var(--accent)",
    animation: "pulse 2s infinite",
  },
};

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <Shield size={22} />
          CERT<span style={{ color: "var(--text)" }}>CHAIN</span>
          <div style={styles.dot} />
        </Link>

        {/* Desktop links */}
        <div style={{ ...styles.links, "@media(maxWidth:640px)": { display: "none" } }} className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} to={l.href} style={styles.link(pathname === l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--text)",
            cursor: "pointer",
          }}
          className="mobile-toggle"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          padding: "1rem 2rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          borderTop: "1px solid var(--border)",
        }}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              style={{ ...styles.link(pathname === l.href), display: "block", textAlign: "center" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
