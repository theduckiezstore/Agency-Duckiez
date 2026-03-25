export default function Footer() {
  return (
    <footer
      className="relative py-10 px-6"
      style={{
        background: "#080C18",
        borderTop: "1px solid rgba(243,208,102,0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Team Duckiez" className="h-7 w-7 object-contain opacity-80" />
          <span
            className="text-sm font-bold tracking-widest uppercase"
            style={{ color: "rgba(243,208,102,0.5)" }}
          >
            Team Duckiez
          </span>
        </div>

        <div
          className="text-xs"
          style={{ color: "rgba(243,208,102,0.3)", letterSpacing: "0.05em" }}
        >
          © {new Date().getFullYear()} Team Duckiez. All rights reserved.
        </div>

        <div className="flex gap-6">
          {["Work", "About", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-widest uppercase transition-colors duration-200"
              style={{ color: "rgba(243,208,102,0.4)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#F3D066";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "rgba(243,208,102,0.4)";
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
