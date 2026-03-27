export default function Footer() {
  const navLinks = [
    { label: "Work", href: "/", external: false },
    { label: "About", href: "/", external: false },
    { label: "Services", href: "https://teamduckiez.vercel.app/", external: true },
    { label: "Contact", href: "#contact", external: false },
  ];

  return (
    <footer
      className="relative py-10 px-6"
      style={{
        background: "#080C18",
        borderTop: "1px solid rgba(243,208,102,0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <button
          onClick={() => window.location.href = "/"}
          style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
          className="flex items-center gap-3"
        >
          <img
            src="/logo.png"
            alt="Team Duckiez"
            className="h-7 w-7 object-contain opacity-80"
          />
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: "rgba(243,208,102,0.5)" }}
          >
            Team Duckiez
          </span>
        </button>

        <div
          className="text-xs"
          style={{ color: "rgba(243,208,102,0.3)", letterSpacing: "0.05em" }}
        >
          © {new Date().getFullYear()} Team Duckiez. All rights reserved.
        </div>

        <div className="flex gap-6">
          {navLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-widest uppercase transition-colors duration-200 cursor-pointer"
                style={{ color: "rgba(243,208,102,0.4)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#F3D066";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(243,208,102,0.4)";
                }}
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
                className="text-xs tracking-widest uppercase transition-colors duration-200 cursor-pointer"
                style={{ color: "rgba(243,208,102,0.4)", background: "none", border: "none", padding: 0 }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#F3D066";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "rgba(243,208,102,0.4)";
                }}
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
