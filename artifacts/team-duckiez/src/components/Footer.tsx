export default function Footer() {
  const navLinks = [
    { label: "Work",     href: "/",                              external: false },
    { label: "About",    href: "/",                              external: false },
    { label: "Services", href: "https://teamduckiez.vercel.app/", external: true },
    { label: "Contact",  href: "#contact",                       external: false },
  ];

  return (
    <footer
      style={{
        background: "#111827",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "clamp(2.5rem, 5vw, 3.5rem) clamp(1.5rem, 6vw, 4rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        {/* Logo + wordmark */}
        <button
          onClick={() => (window.location.href = "/")}
          style={{ background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.65rem" }}
        >
          <img
            src="/logo.png"
            alt="Team Duckiez"
            style={{ height: "1.75rem", width: "1.75rem", objectFit: "contain", opacity: 0.85 }}
          />
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.75rem",
              fontWeight: 800,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            Team Duckiez
          </span>
        </button>

        {/* Copyright */}
        <div
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.72rem",
            color: "rgba(255,255,255,0.25)",
            letterSpacing: "0.05em",
          }}
        >
          © {new Date().getFullYear()} Team Duckiez. All rights reserved.
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          {navLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  textDecoration: "none",
                  transition: "color 0.18s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.8)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)"; }}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                onClick={() => {
                  if (item.href.startsWith("#")) {
                    document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.location.href = item.href;
                  }
                }}
                style={{
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.35)",
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  transition: "color 0.18s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.8)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.35)"; }}
              >
                {item.label}
              </button>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
