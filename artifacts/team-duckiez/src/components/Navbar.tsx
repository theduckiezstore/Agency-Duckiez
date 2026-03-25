import { useEffect, useRef } from "react";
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

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0.5 left-0 right-0 z-40 nav-blur">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo.png" alt="Team Duckiez" className="h-9 w-9 object-contain" />
          <span className="font-bold text-lg tracking-wider uppercase" style={{ color: "#F3D066", letterSpacing: "0.15em" }}>
            Team Duckiez
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) =>
            link.isRoute ? (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase transition-colors duration-200"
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
                className="text-sm font-medium tracking-widest uppercase transition-colors duration-200"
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
                className="text-sm font-medium tracking-widest uppercase transition-colors duration-200"
                style={{ color: "rgba(243, 208, 102, 0.65)", letterSpacing: "0.12em" }}
                onMouseEnter={(e) => { gsap.to(e.currentTarget, { color: "#F3D066", duration: 0.2 }); }}
                onMouseLeave={(e) => { gsap.to(e.currentTarget, { color: "rgba(243, 208, 102, 0.65)", duration: 0.2 }); }}
              >
                {link.label}
              </a>
            )
          )}
        </div>

        <a
          href="mailto:theduckiezstore@gmail.com?subject=Project Inquiry: Team Duckiez Service"
          className="cta-btn px-5 py-2 text-xs hidden md:block"
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
}
