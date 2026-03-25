import { useEffect } from "react";

interface ProjectInitializationPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectInitializationPortal({
  isOpen,
  onClose,
}: ProjectInitializationPortalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "20px",
        animation: "fadeIn 0.25s ease-out",
      }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "linear-gradient(135deg, #0A0F1E 0%, #080C18 100%)",
          border: "1px solid rgba(243,208,102,0.22)",
          borderRadius: "20px",
          padding: "40px 32px",
          maxWidth: "420px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 0 60px rgba(243,208,102,0.1), 0 30px 80px rgba(0,0,0,0.8)",
          animation: "slideUp 0.3s cubic-bezier(0.34,1.4,0.64,1)",
        }}
      >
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
          <div style={{ color: "#F3D066", fontWeight: 600, fontSize: "13px", marginTop: "8px" }}>
            📧 theduckiezstore@gmail.com
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
          {/* Call Now */}
          <a
            href="tel:+19453349791"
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

          {/* Send Email */}
          <a
            href="mailto:theduckiezstore@gmail.com?subject=Project Inquiry: Team Duckiez Service"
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
      </div>
    </div>
  );
}
