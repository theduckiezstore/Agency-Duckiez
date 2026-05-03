import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";

/* ─── Tier data ──────────────────────────────────────────── */
const tiers = [
  {
    num: "01",
    name: "Foundation",
    oldPrice: "$799.99",
    price: "$599",
    cents: ".97",
    cadence: "/mo",
    tag: "Start here",
    headline: "Infrastructure that converts.",
    description:
      "A precision-engineered landing page designed to establish instant authority and capture attention in under three seconds.",
    includes: null,
    features: [
      "Single-page React / Next.js build",
      "Mobile-responsive at every breakpoint",
      "SEO baseline — structured metadata, semantic HTML",
      "Vercel deployment + custom domain mapping",
      "Contact button integration",
    ],
    badges: null,
    ctaText: "Inquire",
    featured: false,
  },
  {
    num: "02",
    name: "Growth",
    oldPrice: "$1,099.97",
    price: "$799",
    cents: ".97",
    cadence: "/mo",
    tag: "Most requested",
    headline: "Your business moves. Your site keeps up.",
    description:
      "A dynamic ecosystem that syncs your real-world presence with the digital world — inventory, location, leads, analytics.",
    includes: "Everything in Foundation, plus:",
    features: [
      "Google My Business sync — location & reviews",
      "Monthly analytics report + speed audit",
      "Lead-capture form → email / SMS routing",
      "Content management — unlimited copy & image updates",
    ],
    badges: null,
    ctaText: "Inquire",
    featured: true,
  },
  {
    num: "03",
    name: "Scale",
    oldPrice: "$1,399.97",
    price: "$999",
    cents: ".99",
    cadence: "/mo",
    tag: "Growth accelerator",
    headline: "Architecture built for volume.",
    description:
      "Multi-page, CRM-connected, financially intelligent. For operators who need their site to qualify leads before a human touches them.",
    includes: "Everything in Growth, plus:",
    features: [
      "Multi-page architecture — Home, Services, About, Contact",
      "CRM lead routing (HubSpot, Notion, Airtable)",
      "Embedded financial calculator or product configurator",
      "48-hour turnaround guarantee on any update",
    ],
    badges: null,
    ctaText: "Inquire",
    featured: false,
  },
  {
    num: "04",
    name: "Legacy",
    oldPrice: null,
    price: "$1,199",
    cents: ".97",
    cadence: "/mo",
    tag: "Flagship tier",
    headline: "When the site is the brand.",
    description:
      "Cinematic 3D orchestration, fluid motion, and edge-deployed infrastructure. A Legacy site isn't visited — it's experienced.",
    includes: "Everything in Scale, plus:",
    features: [
      "Custom Spline or React Three Fiber 3D scene",
      "Optimised 4K background video integration",
      "Priority support — 24-hour response, always",
      "Full GSAP / framer-motion motion design system",
    ],
    badges: null,
    ctaText: "Inquire",
    featured: false,
  },
  {
    num: "05",
    name: "The Architect",
    oldPrice: null,
    price: "$1,499",
    cents: ".97",
    cadence: "/mo",
    tag: "Strategic advisory",
    headline: "Growth is a system, not an accident.",
    description:
      "Beyond execution — a monthly strategic partnership that reviews your conversion metrics, automates your operations, and builds bespoke financial intelligence.",
    includes: "Everything in Legacy, plus:",
    features: [
      "Monthly 1-on-1 strategy audit & conversion review",
      "Advanced automation — client onboarding, lead scoring",
      "Bespoke content strategy & editorial planning",
      "Custom business financial calculator integration",
      "Interactive data dashboards & analytics buildout",
    ],
    badges: [
      "Finance Calculator Integration",
      "Advanced Data Analytics",
    ],
    ctaText: "Apply for Partnership",
    featured: false,
  },
  {
    num: "06",
    name: "The Sovereign",
    oldPrice: null,
    price: "$2,499",
    cents: ".97",
    cadence: "/mo",
    tag: "Private office",
    headline: "No constraints. Total ownership.",
    description:
      "Direct, unlimited access to the agency founders. Proprietary IP, enterprise security, and zero cap on development hours or asset requests.",
    includes: "Everything in The Architect, plus:",
    features: [
      "Dedicated private office — board-level decision access",
      "Custom internal tools & proprietary database architecture",
      "Enterprise security + private CDN + domain-email strategy",
      "White-label delivery — your brand, our infrastructure",
      "Unlimited development hours & asset requests",
    ],
    badges: [
      "Finance Calculator Integration",
      "Advanced Data Analytics",
    ],
    ctaText: "Apply for Partnership",
    featured: false,
  },
];

const spring = { type: "spring" as const, stiffness: 90, damping: 22 };

/* ─── Card component ─────────────────────────────────────── */
function PricingCard({ tier, index }: { tier: (typeof tiers)[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ ...spring, delay: index * 0.07 }}
      style={{
        background: tier.featured ? "#111827" : "#ffffff",
        border: tier.featured ? "none" : "1px solid #e5e7eb",
        borderRadius: "1.5rem",
        padding: "clamp(2rem, 3vw, 3rem)",
        boxShadow: tier.featured
          ? "0 20px 60px rgba(0,0,0,0.18)"
          : "0 4px 24px rgba(0,0,0,0.06)",
        display: "flex",
        flexDirection: "column",
        willChange: "transform",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Featured ribbon */}
      {tier.featured && (
        <div
          style={{
            position: "absolute",
            top: "1.5rem",
            right: "1.5rem",
            background: "#D4AF37",
            color: "#111827",
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.55rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "0.3rem 0.8rem",
            borderRadius: "999px",
          }}
        >
          Most Popular
        </div>
      )}

      {/* Number */}
      <div
        style={{
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.6rem",
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: tier.featured ? "rgba(212,175,55,0.5)" : "#9ca3af",
          marginBottom: "1.25rem",
        }}
      >
        {tier.num}
      </div>

      {/* Name */}
      <h2
        style={{
          fontFamily: "var(--app-font-serif)",
          fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)",
          fontWeight: 700,
          lineHeight: 1.1,
          color: tier.featured ? "#ffffff" : "#111827",
          marginBottom: "1.75rem",
          letterSpacing: "-0.01em",
        }}
      >
        {tier.name}
      </h2>

      {/* Price block */}
      <div style={{ marginBottom: "1.75rem" }}>
        {/* Strikethrough old price */}
        {tier.oldPrice && (
          <div
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.82rem",
              fontWeight: 400,
              color: "#9ca3af",
              textDecoration: "line-through",
              textDecorationThickness: "1px",
              marginBottom: "0.35rem",
            }}
          >
            {tier.oldPrice}
          </div>
        )}

        {/* Current price */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "0.08rem" }}>
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.9rem",
              fontWeight: 400,
              color: tier.oldPrice
                ? "#2D5A27"
                : tier.featured
                ? "#D4AF37"
                : "#111827",
              alignSelf: "flex-start",
              marginTop: "0.5rem",
            }}
          >
            $
          </span>
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "clamp(2.4rem, 4vw, 3.4rem)",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: tier.oldPrice
                ? "#2D5A27"
                : tier.featured
                ? "#D4AF37"
                : "#111827",
            }}
          >
            {tier.price.replace("$", "")}
          </span>
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "1rem",
              fontWeight: 400,
              color: tier.oldPrice
                ? "#4a7c40"
                : tier.featured
                ? "rgba(212,175,55,0.6)"
                : "#6b7280",
            }}
          >
            {tier.cents}
          </span>
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.78rem",
              fontWeight: 400,
              color: tier.featured ? "rgba(255,255,255,0.35)" : "#9ca3af",
              marginLeft: "0.4rem",
              letterSpacing: "0.04em",
            }}
          >
            {tier.cadence}
          </span>
        </div>
      </div>

      {/* Hairline */}
      <div
        style={{
          height: "1px",
          background: tier.featured ? "rgba(255,255,255,0.08)" : "#f3f4f6",
          marginBottom: "1.5rem",
        }}
      />

      {/* Badges */}
      {tier.badges && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.25rem" }}>
          {tier.badges.map((b) => (
            <span
              key={b}
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.52rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#2D5A27",
                background: "rgba(45,90,39,0.08)",
                border: "1px solid rgba(45,90,39,0.2)",
                padding: "0.25rem 0.65rem",
                borderRadius: "999px",
              }}
            >
              ✦ {b}
            </span>
          ))}
        </div>
      )}

      {/* Description */}
      <p
        style={{
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.85rem",
          fontWeight: 400,
          lineHeight: 1.75,
          color: tier.featured ? "rgba(255,255,255,0.5)" : "#6b7280",
          marginBottom: "1.5rem",
        }}
      >
        {tier.description}
      </p>

      {/* Includes label */}
      {tier.includes && (
        <p
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.62rem",
            fontWeight: 600,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: tier.featured ? "rgba(212,175,55,0.5)" : "#9ca3af",
            marginBottom: "0.85rem",
          }}
        >
          {tier.includes}
        </p>
      )}

      {/* Feature list */}
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: "0.6rem",
          flex: 1,
          marginBottom: "2rem",
        }}
      >
        {tier.features.map((f) => (
          <li
            key={f}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.84rem",
              fontWeight: 400,
              lineHeight: 2,
              color: tier.featured ? "rgba(255,255,255,0.65)" : "#374151",
              display: "flex",
              alignItems: "flex-start",
              gap: "0.65rem",
            }}
          >
            <span
              style={{
                color: tier.featured ? "#D4AF37" : "#2D5A27",
                fontWeight: 700,
                flexShrink: 0,
                marginTop: "0.35rem",
                fontSize: "0.6rem",
              }}
            >
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>

      {/* CTA button — full-width, solid */}
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=${encodeURIComponent(
          tier.ctaText === "Apply for Partnership"
            ? `Partnership Application: ${tier.name} — Team Duckiez`
            : `Inquiry: ${tier.name} Plan — Team Duckiez`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "block",
          width: "100%",
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.78rem",
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          textDecoration: "none",
          textAlign: "center",
          padding: "1rem 1.5rem",
          borderRadius: "999px",
          background: tier.featured
            ? "#D4AF37"
            : "#111827",
          color: tier.featured ? "#111827" : "#ffffff",
          transition: "opacity 0.18s, transform 0.18s",
          boxSizing: "border-box",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.opacity = "0.88";
          (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
          (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
        }}
      >
        {tier.ctaText}
      </a>
    </motion.div>
  );
}

/* ─── Page ───────────────────────────────────────────────── */
export default function PricingPage() {
  const headerRef    = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div style={{ minHeight: "100vh", background: "#f9fafb", color: "#111827" }}>

      {/* ── Nav ── */}
      <nav
        style={{
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem clamp(1.5rem, 6vw, 5rem)",
          position: "sticky",
          top: 0,
          zIndex: 40,
        }}
      >
        <Link
          href="/"
          style={{ display: "flex", alignItems: "center", gap: "0.65rem", textDecoration: "none" }}
        >
          <img src="/logo.png" alt="Team Duckiez" style={{ height: "1.8rem", width: "1.8rem", objectFit: "contain" }} />
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#111827",
            }}
          >
            Team Duckiez
          </span>
        </Link>
        <Link
          href="/"
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.72rem",
            fontWeight: 500,
            color: "#6b7280",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#111827"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#6b7280"; }}
        >
          ← Back to Home
        </Link>
      </nav>

      {/* ── Max-width container ── */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 clamp(1.25rem, 4vw, 3rem)",
        }}
      >

        {/* ── Page header ── */}
        <div
          ref={headerRef}
          style={{
            textAlign: "center",
            padding: "clamp(3.5rem, 8vw, 6rem) 0 clamp(2.5rem, 5vw, 4rem)",
            maxWidth: "640px",
            margin: "0 auto",
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            style={{
              display: "inline-block",
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.62rem",
              fontWeight: 600,
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#D4AF37",
              marginBottom: "1.25rem",
            }}
          >
            ✦ Investment Plans
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...spring, delay: 0.08 }}
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(2.4rem, 6vw, 4.5rem)",
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              color: "#111827",
              marginBottom: "1.25rem",
            }}
          >
            Transparent Pricing.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...spring, delay: 0.15 }}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "1rem",
              fontWeight: 400,
              lineHeight: 1.75,
              color: "#6b7280",
            }}
          >
            One-time build. You own your code. Ongoing orchestration keeps your
            digital asset razor-sharp — zero friction, always current.
          </motion.p>
        </div>

        {/* ── Card grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "2rem",
            paddingBottom: "clamp(4rem, 8vw, 6rem)",
            alignItems: "stretch",
          }}
        >
          {tiers.map((tier, i) => (
            <PricingCard key={tier.num} tier={tier} index={i} />
          ))}
        </div>

        {/* ── Footer editorial ── */}
        <div
          style={{
            borderTop: "1px solid #e5e7eb",
            paddingTop: "clamp(2.5rem, 5vw, 4rem)",
            paddingBottom: "clamp(4rem, 8vw, 6rem)",
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(2rem, 4vw, 4rem)",
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          {/* Left */}
          <div style={{ maxWidth: "420px" }}>
            <h3
              style={{
                fontFamily: "var(--app-font-serif)",
                fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: "0.75rem",
                lineHeight: 1.25,
              }}
            >
              Not sure which tier fits?
            </h3>
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.9rem",
                lineHeight: 1.75,
                color: "#6b7280",
                marginBottom: "1.75rem",
              }}
            >
              Send a message and we'll help you find the right level for your
              goals — no sales pressure, no lock-in.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {[
                {
                  label: "Email Us",
                  href: "https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=Project+Inquiry:+Team+Duckiez",
                },
                { label: "Instagram", href: "https://www.instagram.com/toniez.ng" },
                { label: "Call Us", href: "tel:+19453349791" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    fontFamily: "var(--app-font-sans)",
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    color: "#374151",
                    background: "#ffffff",
                    border: "1px solid #d1d5db",
                    borderRadius: "999px",
                    padding: "0.65rem 1.4rem",
                    textDecoration: "none",
                    transition: "background 0.15s, border-color 0.15s, color 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "#111827";
                    el.style.borderColor = "#111827";
                    el.style.color = "#ffffff";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.background = "#ffffff";
                    el.style.borderColor = "#d1d5db";
                    el.style.color = "#374151";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "1rem",
              padding: "1.75rem 2rem",
              maxWidth: "320px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.62rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#9ca3af",
                marginBottom: "0.75rem",
              }}
            >
              Additive model
            </p>
            <p
              style={{
                fontFamily: "var(--app-font-sans)",
                fontSize: "0.88rem",
                lineHeight: 1.8,
                color: "#374151",
              }}
            >
              Every tier is a superset of the one before it. You never lose
              capabilities as you grow — you only gain them.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
