import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";

const tiers = [
  {
    num: "01",
    name: "Foundation",
    price: "499",
    cents: ".97",
    cadence: "/ mo",
    tag: "Start here",
    headline: "Infrastructure that converts.",
    description:
      "A precision-engineered, high-performance landing page designed to establish instant authority and capture attention in under three seconds.",
    includes: null,
    features: [
      "Single-page React / Next.js build",
      "Mobile-responsive at every breakpoint",
      "SEO baseline — structured metadata, semantic HTML",
      "Vercel deployment + custom domain mapping",
      "Contact button integration",
    ],
  },
  {
    num: "02",
    name: "Growth",
    price: "599",
    cents: ".97",
    cadence: "/ mo",
    tag: "Most requested",
    headline: "Your business moves. Your site keeps up.",
    description:
      "A dynamic ecosystem that syncs your real-world presence with the digital world in real time — inventory, location, leads, analytics.",
    includes: "Everything in Foundation, plus:",
    features: [
      "Google My Business sync — location & reviews",
      "Monthly analytics report + speed audit",
      "Lead-capture form → email / SMS routing",
      "Content management — unlimited copy & image updates",
    ],
  },
  {
    num: "03",
    name: "Scale",
    price: "799",
    cents: ".97",
    cadence: "/ mo",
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
  },
  {
    num: "04",
    name: "Legacy",
    price: "999",
    cents: ".97",
    cadence: "/ mo",
    tag: "Flagship tier",
    headline: "When the site is the brand.",
    description:
      "Cinematic 3D orchestration, fluid motion, and edge-deployed infrastructure. A Vanguard site isn't visited — it's experienced.",
    includes: "Everything in Scale, plus:",
    features: [
      "Custom Spline or React Three Fiber 3D scene",
      "Optimised 4K background video integration",
      "Priority support — 24-hour response, always",
      "Full GSAP / framer-motion motion design system",
    ],
  },
];

const spring = { type: "spring" as const, stiffness: 100, damping: 20 };

function Tier({ tier, index }: { tier: (typeof tiers)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isLast = index === tiers.length - 1;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ ...spring, delay: index * 0.09 }}
      style={{
        flex: "0 0 auto",
        width: "clamp(300px, 33vw, 420px)",
        scrollSnapAlign: "start",
        willChange: "transform",
        paddingRight: isLast ? 0 : "4rem",
        borderRight: isLast ? "none" : "1px solid rgba(212,175,55,0.15)",
        paddingLeft: index === 0 ? 0 : "4rem",
        display: "flex",
        flexDirection: "column",
        gap: "0",
      }}
    >
      {/* Number + tag row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "2.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.6rem",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(212,175,55,0.28)",
          }}
        >
          {tier.num}
        </span>
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.55rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(212,175,55,0.42)",
            border: "1px solid rgba(212,175,55,0.18)",
            padding: "0.28rem 0.75rem",
          }}
        >
          {tier.tag}
        </span>
      </div>

      {/* Tier name */}
      <h2
        style={{
          fontFamily: "var(--app-font-serif)",
          fontSize: "clamp(1.8rem, 2.8vw, 2.4rem)",
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.01em",
          textTransform: "uppercase",
          color: "#FDFDFD",
          marginBottom: "2rem",
        }}
      >
        {tier.name}
      </h2>

      {/* Price */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "0.15rem",
          marginBottom: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.85rem",
            fontWeight: 300,
            color: "rgba(212,175,55,0.45)",
            alignSelf: "flex-start",
            marginTop: "0.55rem",
          }}
        >
          $
        </span>
        <span
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "clamp(2.8rem, 4.5vw, 4rem)",
            fontWeight: 900,
            lineHeight: 1,
            color: "#D4AF37",
            letterSpacing: "-0.02em",
          }}
        >
          {tier.price}
        </span>
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "1rem",
            fontWeight: 300,
            color: "rgba(212,175,55,0.38)",
          }}
        >
          {tier.cents}
        </span>
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.7rem",
            fontWeight: 300,
            letterSpacing: "0.1em",
            color: "rgba(212,175,55,0.28)",
            marginLeft: "0.3rem",
          }}
        >
          {tier.cadence}
        </span>
      </div>

      {/* Hairline */}
      <div
        style={{
          height: "1px",
          background: "rgba(212,175,55,0.1)",
          margin: "1.75rem 0",
        }}
      />

      {/* Headline */}
      <p
        style={{
          fontFamily: "var(--app-font-serif)",
          fontSize: "clamp(0.9rem, 1.3vw, 1.1rem)",
          fontStyle: "italic",
          lineHeight: 1.55,
          color: "rgba(253,253,253,0.6)",
          marginBottom: "1rem",
        }}
      >
        "{tier.headline}"
      </p>

      {/* Description */}
      <p
        style={{
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.82rem",
          fontWeight: 300,
          lineHeight: 1.85,
          color: "rgba(253,253,253,0.3)",
          marginBottom: "2rem",
        }}
      >
        {tier.description}
      </p>

      {/* Includes label */}
      {tier.includes && (
        <p
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(212,175,55,0.35)",
            marginBottom: "1rem",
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
          gap: "0.85rem",
          flex: 1,
          marginBottom: "2.5rem",
        }}
      >
        {tier.features.map((f) => (
          <li
            key={f}
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.8rem",
              fontWeight: 300,
              lineHeight: 1.7,
              color: "rgba(253,253,253,0.42)",
              display: "flex",
              gap: "0.75rem",
              alignItems: "flex-start",
            }}
          >
            <span style={{ color: "rgba(212,175,55,0.4)", flexShrink: 0, marginTop: "0.15rem" }}>
              —
            </span>
            {f}
          </li>
        ))}
      </ul>

      {/* Ghost CTA */}
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=Inquiry:+${encodeURIComponent(tier.name)}+Plan+-+Team+Duckiez`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-block",
          fontFamily: "var(--app-font-sans)",
          fontSize: "0.72rem",
          fontWeight: 400,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(212,175,55,0.65)",
          border: "1px solid rgba(212,175,55,0.22)",
          padding: "0.9rem 2rem",
          textDecoration: "none",
          textAlign: "center",
          transition: "border-color 0.2s, color 0.2s, text-decoration 0.2s",
          background: "transparent",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.color = "#D4AF37";
          (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.6)";
          (e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.color = "rgba(212,175,55,0.65)";
          (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.22)";
          (e.currentTarget as HTMLAnchorElement).style.textDecoration = "none";
        }}
      >
        Inquire
      </a>
    </motion.div>
  );
}

export default function PricingPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080808",
        color: "#FDFDFD",
        overflowX: "hidden",
      }}
    >
      {/* Subtle radial backdrop */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 35% at 50% 0%, rgba(212,175,55,0.05) 0%, transparent 70%)",
        }}
      />

      {/* Nav */}
      <nav
        className="nav-blur"
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.25rem clamp(1.5rem, 6vw, 5rem)",
          borderBottom: "1px solid rgba(212,175,55,0.08)",
        }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
          <img src="/logo.png" alt="Team Duckiez" style={{ height: "2rem", width: "2rem", objectFit: "contain" }} />
          <span
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#D4AF37",
            }}
          >
            Team Duckiez
          </span>
        </Link>
        <Link
          href="/"
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(212,175,55,0.5)",
            textDecoration: "none",
            border: "1px solid rgba(212,175,55,0.18)",
            padding: "0.55rem 1.25rem",
            transition: "color 0.2s, border-color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color = "#D4AF37";
            (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.5)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color = "rgba(212,175,55,0.5)";
            (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.18)";
          }}
        >
          ← Home
        </Link>
      </nav>

      {/* Page header */}
      <div
        ref={headerRef}
        style={{
          padding: "clamp(4rem, 10vw, 8rem) clamp(1.5rem, 6vw, 5rem) clamp(3rem, 6vw, 5rem)",
          maxWidth: "720px",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={headerInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.62rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "rgba(212,175,55,0.4)",
            marginBottom: "1.75rem",
          }}
        >
          ✦ Investment Plans
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...spring, delay: 0.1 }}
          style={{
            fontFamily: "var(--app-font-serif)",
            fontSize: "clamp(3rem, 7vw, 6.5rem)",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            marginBottom: "1.75rem",
          }}
        >
          <span style={{ color: "#D4AF37" }}>Transparent</span>
          <br />
          <span style={{ color: "#FDFDFD" }}>Pricing.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...spring, delay: 0.2 }}
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.85rem",
            fontWeight: 300,
            lineHeight: 1.9,
            color: "rgba(253,253,253,0.28)",
            maxWidth: "48ch",
          }}
        >
          One-time build. You own your code. Ongoing orchestration keeps your
          digital asset razor-sharp — zero friction, always current.
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={headerInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          padding: "0 clamp(1.5rem, 6vw, 5rem)",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--app-font-sans)",
            fontSize: "0.58rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(212,175,55,0.25)",
          }}
        >
          Scroll to compare
        </span>
        <div
          style={{
            height: "1px",
            width: "3rem",
            background: "rgba(212,175,55,0.15)",
          }}
        />
        <span style={{ color: "rgba(212,175,55,0.25)", fontSize: "0.7rem" }}>→</span>
      </motion.div>

      {/* ── Horizontal scroll track ── */}
      <div
        style={{
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
          padding: "0 clamp(1.5rem, 6vw, 5rem) clamp(5rem, 10vw, 8rem)",
          display: "flex",
          gap: 0,
          alignItems: "flex-start",
        }}
        className="hide-scrollbar"
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          @media (max-width: 768px) {
            .hide-scrollbar > div { width: clamp(260px, 78vw, 340px) !important; }
          }
        `}</style>

        {tiers.map((tier, i) => (
          <Tier key={tier.num} tier={tier} index={i} />
        ))}
      </div>

      {/* Bottom editorial note */}
      <div
        style={{
          padding: "0 clamp(1.5rem, 6vw, 5rem) clamp(4rem, 8vw, 6rem)",
          borderTop: "1px solid rgba(212,175,55,0.07)",
          paddingTop: "clamp(3rem, 6vw, 5rem)",
          display: "flex",
          flexWrap: "wrap",
          gap: "clamp(2rem, 4vw, 4rem)",
          alignItems: "flex-start",
          justifyContent: "space-between",
        }}
      >
        {/* Left: not sure block */}
        <div style={{ maxWidth: "420px" }}>
          <p
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              color: "#FDFDFD",
              marginBottom: "1rem",
            }}
          >
            Not sure which tier fits?
          </p>
          <p
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.82rem",
              fontWeight: 300,
              lineHeight: 1.85,
              color: "rgba(253,253,253,0.28)",
              marginBottom: "2rem",
            }}
          >
            Send a message and we'll help you find the right level for your
            goals — no sales pressure, no lock-in.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {[
              {
                label: "Email Us",
                href: "https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=Project+Inquiry:+Team+Duckiez",
              },
              {
                label: "Instagram",
                href: "https://www.instagram.com/toniez.ng",
              },
              { label: "Call Us", href: "tel:+19453349791" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                style={{
                  fontFamily: "var(--app-font-sans)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(212,175,55,0.55)",
                  border: "1px solid rgba(212,175,55,0.18)",
                  padding: "0.75rem 1.5rem",
                  textDecoration: "none",
                  background: "transparent",
                  transition: "color 0.2s, border-color 0.2s, text-decoration 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "#D4AF37";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.5)";
                  (e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = "rgba(212,175,55,0.55)";
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(212,175,55,0.18)";
                  (e.currentTarget as HTMLAnchorElement).style.textDecoration = "none";
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: additive logic note */}
        <div
          style={{
            maxWidth: "300px",
            paddingLeft: "clamp(0px, 4vw, 2rem)",
            borderLeft: "1px solid rgba(212,175,55,0.1)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.6rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(212,175,55,0.28)",
              marginBottom: "1rem",
            }}
          >
            Additive model
          </p>
          <p
            style={{
              fontFamily: "var(--app-font-sans)",
              fontSize: "0.78rem",
              fontWeight: 300,
              lineHeight: 1.9,
              color: "rgba(253,253,253,0.22)",
              fontStyle: "italic",
            }}
          >
            Every tier is a superset of the one before it. You never lose
            capabilities as you grow — you only gain them.
          </p>
        </div>
      </div>
    </div>
  );
}
