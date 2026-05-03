import { useState } from "react";
import { Link } from "wouter";

const NAV_COLS = [
  {
    heading: "Services",
    links: [
      { label: "Animation & Film",       href: "#services" },
      { label: "Game Development",       href: "#services" },
      { label: "Interactive Experiences",href: "#services" },
      { label: "Brand & Motion",         href: "#services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us",  href: "#about"   },
      { label: "Pricing",   href: "/pricing", route: true },
      { label: "Contact",   href: "#contact" },
      { label: "Work",      href: "#projects" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "Instagram", href: "https://instagram.com", external: true, icon: "📸" },
      { label: "Twitter",   href: "https://twitter.com",   external: true, icon: "𝕏" },
      { label: "LinkedIn",  href: "https://linkedin.com",  external: true, icon: "in" },
      { label: "YouTube",   href: "https://youtube.com",   external: true, icon: "▶" },
    ],
  },
];

const LINK_STYLE: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--app-font-sans)",
  fontSize: "0.9rem",
  fontWeight: 400,
  color: "#374151",
  textDecoration: "none",
  lineHeight: 1,
  background: "none",
  border: "none",
  padding: 0,
  cursor: "pointer",
  textAlign: "left",
  transition: "color 0.18s",
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubmitted(true); setEmail(""); }
  };

  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        /* Tall enough for the big brand text at bottom */
        paddingBottom: 0,
      }}
    >
      {/* ════════════════════════════════════════════════════════
          BACKGROUND — floral image rotated -90° (CCW)
          A large square div is centred & rotated so the
          portrait image fills the landscape footer perfectly.
      ════════════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            /* Large square so rotating -90° still covers the footer */
            width: "200vmax",
            height: "200vmax",
            transform: "translate(-50%, -50%) rotate(-90deg)",
          }}
        >
          <img
            src="/floral-footer.jpg"
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>

        {/* Light airy overlay — keeps the Finsyc feel */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.58)",
          }}
        />
      </div>

      {/* ════════════════════════════════════════════════════════
          TOP CONTENT — newsletter + nav columns
      ════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "clamp(3.5rem, 7vw, 6rem) clamp(1.5rem, 5vw, 4rem) 2rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 5vw, 6rem)",
          alignItems: "start",
        }}
        className="footer-top-grid"
      >
        <style>{`
          @media (max-width: 680px) {
            .footer-top-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>

        {/* ── Left: newsletter ── */}
        <div>
          <h3
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
              fontWeight: 700,
              color: "#111827",
              marginBottom: "0.6rem",
              lineHeight: 1.3,
            }}
          >
            Stay tuned for more updates
          </h3>
          <p
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.9rem",
              color: "#6B7280",
              lineHeight: 1.7,
              marginBottom: "1.5rem",
              maxWidth: "36ch",
            }}
          >
            Get the latest on cinematic design, studio launches, and digital assets — straight to your inbox.
          </p>

          {submitted ? (
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.88rem",
                color: "#2D6A4F",
                fontWeight: 600,
              }}
            >
              ✓ You're in. Talk soon.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(255,255,255,0.82)",
                border: "1.5px solid rgba(17,24,39,0.14)",
                borderRadius: "999px",
                padding: "0.3rem 0.3rem 0.3rem 1.1rem",
                boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
                maxWidth: "380px",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.875rem",
                  color: "#111827",
                  minWidth: 0,
                }}
              />
              <button
                type="submit"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  background: "#111827",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "999px",
                  padding: "0.65rem 1.2rem",
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "background 0.18s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#1f2937"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "#111827"; }}
              >
                Subscribe
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "1.3rem",
                    height: "1.3rem",
                    background: "rgba(255,255,255,0.15)",
                    borderRadius: "50%",
                    fontSize: "0.72rem",
                  }}
                >
                  →
                </span>
              </button>
            </form>
          )}
        </div>

        {/* ── Right: nav columns ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "clamp(1.5rem, 3vw, 3rem)",
          }}
        >
          {NAV_COLS.map((col) => (
            <div key={col.heading}>
              <div
                style={{
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: "#111827",
                  marginBottom: "1.25rem",
                  letterSpacing: "0.02em",
                }}
              >
                {col.heading}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {col.links.map((link) => {
                  const labelEl = (
                    <>
                      {link.icon && (
                        <span style={{ fontSize: "0.75rem", marginRight: "0.4rem", opacity: 0.7 }}>
                          {link.icon}
                        </span>
                      )}
                      {link.label}
                    </>
                  );

                  if ((link as any).external) {
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={LINK_STYLE}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#111827"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                      >
                        {labelEl}
                      </a>
                    );
                  }
                  if ((link as any).route) {
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        style={LINK_STYLE}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#111827"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                      >
                        {labelEl}
                      </Link>
                    );
                  }
                  return (
                    <button
                      key={link.label}
                      onClick={() => {
                        const el = document.querySelector(link.href);
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        else window.location.href = link.href;
                      }}
                      style={LINK_STYLE}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#111827"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                    >
                      {labelEl}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════
          GIANT BRAND TEXT — "DUCKIEZ"
          Fills the full width, hugs the bottom edge.
          Dark forest green exactly like Finsyc's logo colour.
      ════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          overflow: "hidden",
          /* Pull up so the text's natural descender acts as bottom padding */
          lineHeight: 0.82,
        }}
      >
        {/* Copyright line sits just above the massive word */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 clamp(1.5rem, 4vw, 4rem)",
            marginBottom: "0.5rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.72rem",
              color: "#6B7280",
              letterSpacing: "0.05em",
            }}
          >
            © {new Date().getFullYear()} Team Duckiez. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.72rem",
              color: "#9CA3AF",
              letterSpacing: "0.05em",
            }}
          >
            Built with ✦ &amp; precision
          </span>
        </div>

        {/* The massive word — letterSpacing tight, no wrap */}
        <div
          style={{
            fontFamily: "var(--app-font-serif)",
            /* Scale font so "Duckiez" spans full viewport width */
            fontSize: "clamp(7rem, 19.5vw, 22rem)",
            fontWeight: 900,
            color: "#0C1A0E",
            letterSpacing: "-0.035em",
            lineHeight: 0.82,
            whiteSpace: "nowrap",
            paddingLeft: "clamp(0.5rem, 1.5vw, 2rem)",
            /* Allow the text to optically bleed at the bottom */
            paddingBottom: 0,
            marginBottom: "-0.12em",
            userSelect: "none",
          }}
        >
          Duckiez
        </div>
      </div>
    </footer>
  );
}
