import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import gsap from "gsap";
import ProjectInitializationPortal from "./ProjectInitializationPortal";

const navLinks = [
  { label: "Work",     href: "#projects", external: false },
  { label: "About",    href: "#about",    external: false },
  { label: "Services", href: "https://teamduckiez.vercel.app/", external: true },
  { label: "Pricing",  href: "/pricing",  external: false, isRoute: true },
  { label: "Contact",  href: "#contact",  external: false },
];

export default function Navbar() {
  const navRef   = useRef<HTMLElement>(null);
  const [portalOpen, setPortalOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -64, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.4 }
    );
  }, []);

  return (
    <>
      <ProjectInitializationPortal isOpen={portalOpen} onClose={() => setPortalOpen(false)} />

      <nav
        ref={navRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 40,
          /* Glass panel — works on light and dark hero backgrounds */
          background: "rgba(255,255,255,0.55)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255,255,255,0.35)",
          boxShadow: "0 1px 24px rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 clamp(1.25rem, 4vw, 3rem)",
            height: "64px",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          {/* Logo — left column */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none" }}>
            <img src="/logo.png" alt="Team Duckiez" style={{ height: "2rem", width: "2rem", objectFit: "contain" }} />
            <span
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.78rem",
                fontWeight: 800,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#111827",
              }}
            >
              Team Duckiez
            </span>
          </a>

          {/* Nav links — center column */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: "2rem" }}>
            {navLinks.map((link) => {
              const sharedStyle: React.CSSProperties = {
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.78rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "#374151",
                textDecoration: "none",
                transition: "color 0.18s",
              };

              if (link.isRoute) {
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    style={sharedStyle}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#111827"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                  >
                    {link.label}
                  </Link>
                );
              }
              if (link.external) {
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={sharedStyle}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#111827"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                  >
                    {link.label}
                  </a>
                );
              }
              return (
                <a
                  key={link.label}
                  href={link.href}
                  style={sharedStyle}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#111827"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#374151"; }}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* CTAs — right column */}
          <div className="hidden md:flex" style={{ alignItems: "center", gap: "0.75rem", justifyContent: "flex-end" }}>
            {/* Glass "Get Started" button */}
            <button
              onClick={() => setPortalOpen(true)}
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.75rem",
                fontWeight: 500,
                color: "#111827",
                background: "rgba(255,255,255,0.55)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.7)",
                borderRadius: "999px",
                padding: "0.5rem 1.25rem",
                cursor: "pointer",
                boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                transition: "background 0.18s, box-shadow 0.18s",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.85)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.55)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)";
              }}
            >
              Get Started
              <span style={{ fontSize: "0.7rem" }}>↗</span>
            </button>

            {/* Solid "Inquiries" button */}
            <a
              href="mailto:theduckiezstore@gmail.com"
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "#ffffff",
                background: "#111827",
                border: "1px solid #111827",
                borderRadius: "999px",
                padding: "0.5rem 1.25rem",
                textDecoration: "none",
                boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
                transition: "background 0.18s, box-shadow 0.18s",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#1f2937";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.28)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = "#111827";
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 2px 12px rgba(0,0,0,0.18)";
              }}
            >
              Inquiries
              <span style={{ fontSize: "0.75rem" }}>→</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
