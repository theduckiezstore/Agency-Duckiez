import { useEffect, useRef } from "react";
import { Link } from "wouter";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tilt from "react-parallax-tilt";

gsap.registerPlugin(ScrollTrigger);

const tiers = [
  {
    name: "The Sentry",
    subtitle: "Digital Authority, Initialized.",
    upfront: "$199.99",
    monthly: "$29.99/mo",
    tag: "Perfect Start",
    tagColor: "rgba(243,208,102,0.15)",
    headline: "Stop losing leads to slow, generic templates.",
    description: "The Sentry is a precision-engineered, high-performance landing page designed to establish instant trust and capture attention in under 3 seconds.",
    worth: "You're not just buying a page — you're buying a 24/7 digital representative that never sleeps and never misses a lead.",
    features: [
      "Single-page React/Next.js high-performance landing page",
      "Unlimited Updates: price changes, new text, image swaps",
      "Mobile-responsive design & SEO baseline",
      "Vercel deployment & custom domain mapping",
      "Contact button integration",
    ],
    cta: "Initialize My Sentry",
    highlight: false,
  },
  {
    name: "The Fortress",
    subtitle: "Unbreakable Local Dominance.",
    upfront: "$499.99",
    monthly: "$49.99/mo",
    tag: "Most Popular",
    tagColor: "rgba(243,208,102,0.25)",
    headline: "Your business isn't static, so your website shouldn't be either.",
    description: "The Fortress is a dynamic ecosystem that syncs your real-world inventory and location with the digital world in real time.",
    worth: "Most developers build and disappear. We stay. With unlimited inventory and location updates, your Fortress evolves as fast as your business grows.",
    features: [
      "Everything in The Sentry",
      "Multi-page architecture (Home, Services, Contact, About)",
      "Google Maps/GMB Integration: real-time location & review syncing",
      "Dynamic Inventory: unlimited product/service additions & deletions",
      "Contact Form automation (leads sent to your email/phone)",
      "Monthly performance report & speed optimization",
    ],
    cta: "Build My Fortress",
    highlight: true,
  },
  {
    name: "The Vanguard",
    subtitle: "The Anti-Gravity Standard.",
    upfront: "$799.99",
    monthly: "$79.99/mo",
    tag: "Elite Tier",
    tagColor: "rgba(243,208,102,0.15)",
    headline: "For the brands that refuse to blend in.",
    description: "The Vanguard utilizes cinematic 3D orchestration and fluid motion to create an immersive world that commands a premium price for your services.",
    worth: "This is your competitive edge. When your customers experience a Vanguard site, they aren't just visiting a URL — they are entering your territory.",
    features: [
      "Everything in The Sentry & The Fortress",
      "Cinematic Motion: full GSAP/ScrollTrigger orchestration",
      "3D Assets: custom Spline or React Three Fiber interactive elements",
      "Video Integration: optimized 4K background video handling",
      "Premium Hosting: high-bandwidth CDN for heavy visual assets",
      "Priority Support: 24-hour turnaround on any updates",
    ],
    cta: "Enter The Vanguard",
    highlight: false,
  },
];

export default function PricingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12 }
      );
    }
    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.children,
        { y: 80, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.85, ease: "power3.out", stagger: 0.15, delay: 0.4 }
      );
    }
  }, []);

  return (
    <div
      className="min-h-screen relative"
      style={{ background: "#060A14", color: "#F3D066" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(243,208,102,0.07) 0%, transparent 60%)",
        }}
      />

      {/* Nav bar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 nav-blur">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="Team Duckiez" className="h-8 w-8 object-contain" />
          <span className="font-bold tracking-widest uppercase text-sm" style={{ color: "#F3D066" }}>
            Team Duckiez
          </span>
        </Link>
        <Link href="/" className="outline-btn px-5 py-2 text-xs">
          ← Back to Home
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-32 relative z-10">
        {/* Hero */}
        <div ref={heroRef} className="text-center mb-20">
          <div
            className="text-xs font-bold tracking-[0.4em] uppercase mb-4"
            style={{ color: "rgba(243,208,102,0.6)" }}
          >
            ✦ Investment Plans
          </div>
          <h1
            className="font-black leading-none mb-5"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            <span className="gold-text">Transparent</span>
            <span style={{ color: "#fff" }}> Pricing</span>
          </h1>
          <p
            className="max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: "rgba(243,208,102,0.5)" }}
          >
            One-time setup. You own your code. Ongoing orchestration keeps your
            digital asset razor-sharp — zero friction, always evolving.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
          style={{ perspective: "1200px" }}
        >
          {tiers.map((tier) => (
            <Tilt
              key={tier.name}
              tiltMaxAngleX={7}
              tiltMaxAngleY={7}
              glareEnable
              glareMaxOpacity={tier.highlight ? 0.12 : 0.06}
              glareColor="#F3D066"
              glarePosition="all"
              glareBorderRadius="16px"
              transitionSpeed={700}
              scale={1.02}
            >
              <div
                className="rounded-2xl p-8 h-full flex flex-col relative overflow-hidden"
                style={{
                  background: tier.highlight
                    ? "linear-gradient(145deg, rgba(20,26,50,0.95) 0%, rgba(15,20,38,0.98) 100%)"
                    : "linear-gradient(145deg, rgba(12,17,32,0.9) 0%, rgba(10,14,28,0.95) 100%)",
                  border: tier.highlight
                    ? "1px solid rgba(243,208,102,0.45)"
                    : "1px solid rgba(243,208,102,0.12)",
                  boxShadow: tier.highlight
                    ? "0 0 60px rgba(243,208,102,0.12), 0 20px 60px rgba(0,0,0,0.5)"
                    : "0 8px 40px rgba(0,0,0,0.4)",
                }}
              >
                {tier.highlight && (
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: "linear-gradient(90deg, transparent, #F3D066, transparent)" }}
                  />
                )}

                {/* Tag */}
                <div className="mb-6">
                  <span
                    className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{
                      background: tagColor(tier.highlight),
                      border: `1px solid rgba(243,208,102,${tier.highlight ? 0.4 : 0.2})`,
                      color: "#F3D066",
                    }}
                  >
                    {tier.tag}
                  </span>
                </div>

                <div className="mb-2 text-xs tracking-widest uppercase" style={{ color: "rgba(243,208,102,0.5)" }}>
                  {tier.subtitle}
                </div>
                <h2 className="text-2xl font-black mb-2" style={{ color: "#F3D066" }}>
                  {tier.name}
                </h2>
                <p className="text-sm font-semibold mb-2 leading-snug" style={{ color: "rgba(255,255,255,0.75)", fontStyle: "italic" }}>
                  "{tier.headline}"
                </p>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(243,208,102,0.5)" }}>
                  {tier.description}
                </p>
                <div
                  className="rounded-lg p-3 mb-6 text-xs leading-relaxed"
                  style={{
                    background: "rgba(243,208,102,0.06)",
                    border: "1px solid rgba(243,208,102,0.12)",
                    color: "rgba(243,208,102,0.7)",
                  }}
                >
                  <span style={{ color: "#F3D066", fontWeight: 700 }}>The Worth: </span>
                  {tier.worth}
                </div>

                {/* Price */}
                <div className="mb-8 pb-8" style={{ borderBottom: "1px solid rgba(243,208,102,0.1)" }}>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-black text-4xl gold-text">{tier.upfront}</span>
                  </div>
                  <div className="text-xs" style={{ color: "rgba(243,208,102,0.45)" }}>
                    One-time setup & ownership
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-bold text-lg" style={{ color: "#F3D066" }}>{tier.monthly}</span>
                    <span className="text-xs" style={{ color: "rgba(243,208,102,0.45)" }}>orchestration</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-3 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm" style={{ color: "rgba(243,208,102,0.65)" }}>
                      <span className="mt-0.5 shrink-0" style={{ color: "#F3D066" }}>✦</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=Project+Inquiry:+${encodeURIComponent(tier.name)}+-+Team+Duckiez+Service`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tier.highlight ? "cta-btn px-6 py-3 text-sm text-center block" : "outline-btn px-6 py-3 text-sm text-center block"}
                >
                  {tier.cta}
                </a>
              </div>
            </Tilt>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center glass-card rounded-2xl p-12">
          <div className="text-3xl mb-4">🦆</div>
          <h3 className="text-2xl font-black mb-3" style={{ color: "#F3D066" }}>
            Not sure which tier fits?
          </h3>
          <p className="mb-8 text-sm" style={{ color: "rgba(243,208,102,0.5)" }}>
            Send us a message and we'll help you pick the right plan for your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=theduckiezstore@gmail.com&su=Project+Inquiry:+Team+Duckiez+Service"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn px-8 py-3 text-sm"
            >
              Email Us
            </a>
            <a
              href="https://www.instagram.com/toniez.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="outline-btn px-8 py-3 text-sm"
            >
              DM on Instagram
            </a>
            <a
              href="tel:+19453349791"
              className="outline-btn px-8 py-3 text-sm"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function tagColor(highlight: boolean) {
  return highlight ? "rgba(243,208,102,0.2)" : "rgba(243,208,102,0.08)";
}
