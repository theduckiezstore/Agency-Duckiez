import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import gsap from "gsap";

const navLinks = [
  { label: "Work", href: "#projects", external: false },
  { label: "About", href: "#about", external: false },
  { label: "Services", href: "https://teamduckiez.vercel.app/", external: true },
  { label: "Pricing", href: "/pricing", external: false, isRoute: true },
  { label: "Contact", href: "#contact", external: false },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setContactOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0.5 left-0 right-0 z-40 nav-blur">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between pt-[0.1px] pb-[0.1px]">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo.png" alt="Team Duckiez" className="h-9 w-9 object-contain" />
          <span className="tracking-wider uppercase text-[19px] font-extrabold pt-[0px] pb-[0px] pl-[0px] pr-[0px] ml-[0px] mr-[0px] mt-[0px] mb-[0px]" style={{ color: "#F3D066", letterSpacing: "0.15em" }}>
            Team Duckiez
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase"
                style={{ color: "rgba(243, 208, 102, 0.65)", letterSpacing: "0.12em" }}
                onMouseEnter={(e) => { gsap.to(e.currentTarget, { color: "#F3D066", duration: 0.2 }); }}
                onMouseLeave={(e) => { gsap.to(e.currentTarget, { color: "rgba(243, 208, 102, 0.65)", duration: 0.2 }); }}
              >
                {link.label}
              </Link>
            ) : link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium tracking-widest uppercase"
                style={{ color: "rgba(243, 208, 102, 0.65)", letterSpacing: "0.12em" }}
                onMouseEnter={(e) => { gsap.to(e.currentTarget, { color: "#F3D066", duration: 0.2 }); }}
                onMouseLeave={(e) => { gsap.to(e.currentTarget, { color: "rgba(243, 208, 102, 0.65)", duration: 0.2 }); }}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase"
                style={{ color: "rgba(243, 208, 102, 0.65)", letterSpacing: "0.12em" }}
                onMouseEnter={(e) => { gsap.to(e.currentTarget, { color: "#F3D066", duration: 0.2 }); }}
                onMouseLeave={(e) => { gsap.to(e.currentTarget, { color: "rgba(243, 208, 102, 0.65)", duration: 0.2 }); }}
              >
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Let's Talk with dropdown */}
        <div className="relative hidden md:block" ref={dropdownRef}>
          <button
            onClick={() => setContactOpen((o) => !o)}
            className="cta-btn px-5 py-2 text-xs"
          >
            Let's Talk {contactOpen ? "▲" : "▼"}
          </button>

          {contactOpen && (
            <div
              style={{
                position: "absolute",
                top: "calc(100% + 10px)",
                right: 0,
                minWidth: "260px",
                background: "#0B1120",
                border: "1px solid rgba(243,208,102,0.22)",
                borderRadius: "12px",
                padding: "6px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 30px rgba(243,208,102,0.06)",
                zIndex: 100,
                animation: "dropIn 0.2s ease-out",
              }}
            >
              <style>{`
                @keyframes dropIn {
                  from { opacity: 0; transform: translateY(-8px); }
                  to { opacity: 1; transform: translateY(0); }
                }
              `}</style>

              {/* Email */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=Project+Inquiry:+Team+Duckiez+Service"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", borderRadius: "8px", textDecoration: "none", transition: "background 0.15s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(243,208,102,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
              >
                <span style={{ fontSize: "18px" }}>📧</span>
                <div>
                  <div style={{ color: "#F3D066", fontSize: "12px", fontWeight: 600 }}>theduckiezstore@gmail.com</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", marginTop: "1px" }}>Send us an email</div>
                </div>
              </a>

              <div style={{ height: "1px", background: "rgba(243,208,102,0.08)", margin: "2px 0" }} />

              {/* Phone */}
              <a
                href="tel:+19453349791"
                style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", borderRadius: "8px", textDecoration: "none", transition: "background 0.15s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(243,208,102,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
              >
                <span style={{ fontSize: "18px" }}>📞</span>
                <div>
                  <div style={{ color: "#F3D066", fontSize: "12px", fontWeight: 600 }}>+1 (945) 334-9791</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", marginTop: "1px", lineHeight: "1.4" }}>
                    Text 24/7 · Call: 4pm+ Weekdays<br />7am–9pm Weekends &amp; Holidays
                  </div>
                </div>
              </a>

              <div style={{ height: "1px", background: "rgba(243,208,102,0.08)", margin: "2px 0" }} />

              {/* Instagram */}
              <a
                href="https://www.instagram.com/toniez.ng"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", borderRadius: "8px", textDecoration: "none", transition: "background 0.15s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(243,208,102,0.08)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
              >
                <span style={{ fontSize: "18px" }}>📸</span>
                <div>
                  <div style={{ color: "#F3D066", fontSize: "12px", fontWeight: 600 }}>@toniez.ng</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", marginTop: "1px" }}>DM on Instagram</div>
                </div>
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
