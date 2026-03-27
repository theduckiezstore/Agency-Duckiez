import { useEffect, useState, useRef } from "react";

interface ProjectInitializationPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectInitializationPortal({
  isOpen,
  onClose,
}: ProjectInitializationPortalProps) {
  const [confirmed, setConfirmed] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmed(false);
      setCountdown(5);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [isOpen]);

  useEffect(() => {
    if (confirmed) {
      setCountdown(5);
      countRef.current = setInterval(() => {
        setCountdown((c) => {
          if (c <= 1) {
            clearInterval(countRef.current!);
            return 0;
          }
          return c - 1;
        });
      }, 1000);

      timerRef.current = setTimeout(() => {
        onClose();
        setShowToast(true);
        setTimeout(() => setShowToast(false), 4000);
      }, 5000);

      return () => {
        clearTimeout(timerRef.current!);
        clearInterval(countRef.current!);
      };
    }
  }, [confirmed, onClose]);

  const handleCTA = () => setConfirmed(true);

  if (!isOpen && !showToast) return null;

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes spin3d {
          0%   { transform: rotateY(0deg) rotateX(8deg); }
          100% { transform: rotateY(360deg) rotateX(8deg); }
        }
        @keyframes goldPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(243,208,102,0); }
          50%       { box-shadow: 0 0 0 18px rgba(243,208,102,0); }
        }
        @keyframes goldRipple {
          0%   { box-shadow: 0 0 20px rgba(243,208,102,0.6), 0 0 60px rgba(243,208,102,0.3); }
          50%  { box-shadow: 0 0 40px rgba(243,208,102,0.9), 0 0 100px rgba(243,208,102,0.5); }
          100% { box-shadow: 0 0 20px rgba(243,208,102,0.6), 0 0 60px rgba(243,208,102,0.3); }
        }
        @keyframes toastSlide {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes toastFade {
          0%, 70% { opacity: 1; }
          100%    { opacity: 0; }
        }
        @keyframes badgePulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        @keyframes successEntry {
          from { opacity: 0; transform: scale(0.9) translateY(10px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
      {/* Toast Notification */}
      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "28px",
            right: "24px",
            zIndex: 99999,
            background: "linear-gradient(135deg, #0A0F1E, #0D1628)",
            border: "1px solid rgba(243,208,102,0.45)",
            borderRadius: "12px",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            boxShadow: "0 8px 40px rgba(243,208,102,0.2), 0 20px 60px rgba(0,0,0,0.6)",
            animation: "toastSlide 0.4s cubic-bezier(0.34,1.4,0.64,1) forwards, toastFade 4s ease-in-out forwards",
            maxWidth: "320px",
          }}
        >
          <span style={{ fontSize: "20px" }}>🦆</span>
          <div>
            <div style={{ color: "#F3D066", fontWeight: 700, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "2px" }}>
              Transmission Received
            </div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", lineHeight: 1.5 }}>
              We'll follow up within 24 hours. Thank you.
            </div>
          </div>
        </div>
      )}
      {/* Modal Backdrop */}
      {isOpen && (
        <div
          onClick={!confirmed ? onClose : undefined}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.75)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            padding: "20px",
            animation: "fadeIn 0.25s ease-out",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "linear-gradient(135deg, #0A0F1E 0%, #080C18 100%)",
              border: confirmed
                ? "1px solid rgba(243,208,102,0.6)"
                : "1px solid rgba(243,208,102,0.22)",
              borderRadius: "20px",
              padding: "40px 32px",
              maxWidth: "420px",
              width: "100%",
              textAlign: "center",
              boxShadow: confirmed
                ? "0 0 80px rgba(243,208,102,0.2), 0 30px 80px rgba(0,0,0,0.8)"
                : "0 0 60px rgba(243,208,102,0.1), 0 30px 80px rgba(0,0,0,0.8)",
              animation: confirmed
                ? "slideUp 0.4s cubic-bezier(0.34,1.4,0.64,1), goldRipple 2s ease-in-out infinite"
                : "slideUp 0.3s cubic-bezier(0.34,1.4,0.64,1)",
              transition: "border-color 0.6s ease, box-shadow 0.6s ease",
            }}
          >
            {confirmed ? (
              /* ─── SUCCESS STATE ─── */
              (<div style={{ animation: "successEntry 0.5s cubic-bezier(0.34,1.4,0.64,1)" }}>
                {/* Spinning Logo */}
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    margin: "0 auto 28px",
                    perspective: "400px",
                  }}
                >
                  <img
                    src="/duckiez-d-logo.png"
                    alt="Team Duckiez"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                      animation: "spin3d 3s linear infinite",
                      filter: "drop-shadow(0 0 16px rgba(243,208,102,0.7))",
                    }}
                  />
                </div>
                {/* Success Header */}
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 900,
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "#F3D066",
                    marginBottom: "6px",
                    opacity: 0.7,
                  }}
                >
                  ✦ Status: Confirmed
                </div>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: 900,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "#F3D066",
                    marginBottom: "20px",
                    lineHeight: 1.3,
                    textShadow: "0 0 30px rgba(243,208,102,0.5)",
                  }}
                >
                  Initialization<br />Successful
                </h2>
                {/* Body */}
                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.75,
                    color: "rgba(255,255,255,0.65)",
                    marginBottom: "24px",
                    fontStyle: "italic",
                  }}
                >
                  "Your project data has been securely transmitted to our lead architect. We are currently reviewing your vision to ensure it aligns with the Anti-Gravity standard. Expect a high-priority follow-up within 24 hours."
                </p>
                {/* Priority Badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "rgba(243,208,102,0.1)",
                    border: "1px solid rgba(243,208,102,0.35)",
                    borderRadius: "100px",
                    padding: "6px 16px",
                    marginBottom: "28px",
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "#F3D066",
                      display: "inline-block",
                      animation: "badgePulse 1.2s ease-in-out infinite",
                      boxShadow: "0 0 8px rgba(243,208,102,0.8)",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#F3D066",
                    }}
                  >
                    Priority Queue: Active
                  </span>
                </div>
                {/* Countdown */}
                <div style={{ color: "rgba(243,208,102,0.35)", fontSize: "11px", letterSpacing: "0.1em" }}>
                  Closing in {countdown}s...
                </div>
              </div>)
            ) : (
              /* ─── CONTACT STATE ─── */
              (<>
                {/* Logo */}
                <img
                  src="/duckiez-d-logo.png"
                  alt="Team Duckiez D Logo"
                  style={{
                    height: "48px",
                    width: "auto",
                    margin: "0 auto 24px",
                    display: "block",
                  }}
                />
                {/* Title */}
                <h2
                  style={{
                    fontSize: "16px",
                    fontWeight: 900,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "#F3D066",
                    marginBottom: "24px",
                    lineHeight: 1.4,
                  }}
                >
                  Project<br />Initialization<br />Portal
                </h2>
                {/* Contact Info */}
                <div style={{ marginBottom: "28px", lineHeight: 1.8 }}>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px", marginBottom: "12px" }}>
                    REACH OUT
                  </div>
                  <div style={{ color: "#F3D066", fontWeight: 600, fontSize: "13px" }}>
                    📞 +1 (945) 334-9791
                  </div>
                  <div style={{ color: "rgba(243,208,102,0.55)", fontWeight: 400, fontSize: "11px", marginTop: "3px", lineHeight: 1.6 }}>
                    4:00PM–9:00PM Weekdays<br />
                    24/7 Weekends &amp; Holidays
                  </div>
                  <div style={{ color: "#F3D066", fontWeight: 600, fontSize: "13px", marginTop: "8px" }}>
                    📧 theduckiezstore@gmail.com
                  </div>
                </div>
                {/* Action Buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
                  <a
                    href="tel:+19453349791"
                    onClick={handleCTA}
                    style={{
                      display: "block",
                      padding: "12px 20px",
                      background: "linear-gradient(135deg, #F3D066, #D4A017)",
                      color: "#0A0F1E",
                      fontSize: "12px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      borderRadius: "6px",
                      transition: "all 0.2s",
                      border: "none",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 32px rgba(243,208,102,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                    }}
                  >
                    Call Now
                  </a>

                  <a
                    href="mailto:theduckiezstore@gmail.com?subject=Project Inquiry: Team Duckiez Service"
                    onClick={handleCTA}
                    style={{
                      display: "block",
                      padding: "12px 20px",
                      background: "transparent",
                      color: "#F3D066",
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      borderRadius: "6px",
                      border: "1px solid rgba(243,208,102,0.4)",
                      transition: "all 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(243,208,102,0.08)";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "#F3D066";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(243,208,102,0.4)";
                    }}
                  >
                    Send Email
                  </a>
                </div>
                {/* Cancel */}
                <button
                  onClick={onClose}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(243,208,102,0.5)",
                    fontSize: "12px",
                    letterSpacing: "0.03em",
                    cursor: "pointer",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    fontWeight: 500,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#F3D066"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "rgba(243,208,102,0.5)"; }}
                >
                  Cancel
                </button>
              </>)
            )}
          </div>
        </div>
      )}
    </>
  );
}
