import { useState, useRef, useEffect } from "react";
import DOMPurify from "dompurify";

interface Message {
  from: "bot" | "user";
  text: string;
  isHtml?: boolean;
}

const QUICK_ACTIONS = [
  { label: "🏗️ Services", key: "services" },
  { label: "🦆 About Us", key: "about" },
  { label: "🌐 Contacts", key: "contacts" },
  { label: "💰 Pricing", key: "pricing" },
  { label: "📩 Inquiry", key: "inquiry" },
];

const BOT_REPLIES: Record<string, { text: string; isHtml?: boolean }> = {
  services: {
    text: "We offer three elite tiers:<br/><br/>🛡️ <strong>The Sentry</strong> — Landing pages ($199.99 + $29.99/mo)<br/>🏰 <strong>The Fortress</strong> — Business suite ($499.99 + $49.99/mo)<br/>⚔️ <strong>The Vanguard</strong> — 3D cinematic ($799.99 + $79.99/mo)<br/><br/>Each plan includes full ownership of your code.",
    isHtml: true,
  },
  about: {
    text: "Team Duckiez is an elite collective of developers and 3D artists dedicated to building high-performance digital assets. We believe every business deserves a digital home that breathes, moves, and defies gravity.",
  },
  contacts: {
    text: "Reach us at:<br/><br/>📧 theduckiezstore@gmail.com<br/>📞 +1 (945) 334-9791<br/>📸 @toniez.ng on Instagram<br/><br/><a href='https://teamduckiez.vercel.app/' target='_blank' style='color:#F3D066;'>teamduckiez.vercel.app ↗</a>",
    isHtml: true,
  },
  pricing: {
    text: "Quick pricing overview:<br/><br/>🛡️ Sentry — $199.99 + $29.99/mo<br/>🏰 Fortress — $499.99 + $49.99/mo<br/>⚔️ Vanguard — $799.99 + $79.99/mo<br/><br/><a href='/pricing' style='color:#F3D066;'>Full pricing page →</a>",
    isHtml: true,
  },
};

export default function LilDuckiez() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Quack! I'm Lil Duckiez, your digital architect assistant. How can I help you defy gravity today?",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [showButtons, setShowButtons] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }, [messages, open, typing]);

  const handleAction = (key: string) => {
    if (key === "inquiry") return;
    setShowButtons(false);
    setTyping(true);
    setTimeout(() => {
      const reply = BOT_REPLIES[key];
      if (reply) setMessages((m) => [...m, { from: "bot", text: reply.text, isHtml: reply.isHtml }]);
      setTyping(false);
      setShowButtons(true);
    }, 800);
  };

  return (
    <>
      <style>{`
        @keyframes chatPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(243,208,102,0.6), 0 4px 20px rgba(0,0,0,0.5); }
          60% { box-shadow: 0 0 0 10px rgba(243,208,102,0), 0 4px 20px rgba(0,0,0,0.5); }
        }
        @keyframes chatSlideIn {
          from { opacity: 0; transform: translateY(12px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes typingDot {
          0%, 100% { transform: translateY(0); opacity: 0.3; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes waddle {
          0% { transform: translateX(0) rotateZ(-1deg); }
          25% { transform: translateX(2px) rotateZ(2deg); }
          50% { transform: translateX(0) rotateZ(-1deg); }
          75% { transform: translateX(-2px) rotateZ(2deg); }
          100% { transform: translateX(0) rotateZ(-1deg); }
        }
        .duck-waddle {
          display: inline-block;
          animation: waddle 0.8s ease-in-out infinite;
        }
        .chat-msgs::-webkit-scrollbar { display: none; }
        .chat-msgs { -ms-overflow-style: none; scrollbar-width: none; }
        .chat-btn:hover { background: rgba(255,255,255,0.1) !important; border-color: rgba(243,208,102,0.5) !important; }
      `}</style>
      {/* Floating bubble */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle Lil Duckiez chat"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 9999,
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #F3D066, #D4A017)",
          border: "2px solid rgba(255,255,255,0.2)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "26px",
          lineHeight: 1,
          boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
          animation: open ? "none" : "chatPulse 2.5s ease-in-out infinite",
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
      >
        <span className="duck-waddle text-[19px] font-normal text-center">🦆</span>
      </button>
      {/* Chat window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "82px",
            right: "20px",
            zIndex: 9998,
            width: "min(320px, calc(100vw - 40px))",
            maxHeight: "480px",
            borderRadius: "16px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            background: "#0B1120",
            border: "1px solid rgba(243,208,102,0.22)",
            boxShadow: "0 0 40px rgba(243,208,102,0.08), 0 20px 60px rgba(0,0,0,0.7)",
            animation: "chatSlideIn 0.25s cubic-bezier(0.34,1.4,0.64,1)",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "12px 14px",
              background: "rgba(243,208,102,0.06)",
              borderBottom: "1px solid rgba(243,208,102,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "22px", lineHeight: 1 }}>🐥</span>
              <div>
                <div style={{ color: "#F3D066", fontWeight: 700, fontSize: "13px" }}>Lil Duckiez</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", letterSpacing: "0.06em" }}>
                  ● Online
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.6)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                fontWeight: 700,
                lineHeight: 1,
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.15)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.6)"; }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            className="chat-msgs"
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "14px 12px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{ display: "flex", justifyContent: msg.from === "bot" ? "flex-start" : "flex-end" }}
              >
                <div
                  style={{
                    maxWidth: "88%",
                    padding: "8px 12px",
                    borderRadius: msg.from === "bot" ? "4px 12px 12px 12px" : "12px 4px 12px 12px",
                    background: msg.from === "bot" ? "rgba(255,255,255,0.07)" : "linear-gradient(135deg, #F3D066, #D4A017)",
                    color: msg.from === "bot" ? "#FFFFFF" : "#0A0F1E",
                    fontSize: "12.5px",
                    lineHeight: "1.55",
                    border: msg.from === "bot" ? "1px solid rgba(255,255,255,0.08)" : "none",
                    fontWeight: msg.from === "user" ? 600 : 400,
                  }}
                  dangerouslySetInnerHTML={msg.isHtml ? { __html: DOMPurify.sanitize(msg.text) } : undefined}
                >
                  {!msg.isHtml ? msg.text : undefined}
                </div>
              </div>
            ))}

            {typing && (
              <div style={{ display: "flex", gap: "4px", padding: "8px 12px", background: "rgba(255,255,255,0.07)", borderRadius: "4px 12px 12px 12px", width: "fit-content", border: "1px solid rgba(255,255,255,0.08)" }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#F3D066", animation: `typingDot 1.1s ${i * 0.18}s ease-in-out infinite` }} />
                ))}
              </div>
            )}

            {/* Quick actions */}
            {showButtons && !typing && (
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "2px" }}>
                {QUICK_ACTIONS.map((action) =>
                  action.key === "inquiry" ? (
                    <a
                      key={action.key}
                      href="mailto:theduckiezstore@gmail.com?subject=Project Inquiry: Team Duckiez Service"
                      style={{
                        display: "block",
                        padding: "7px 12px",
                        borderRadius: "8px",
                        background: "rgba(243,208,102,0.12)",
                        border: "1px solid #F3D066",
                        color: "#FFFFFF",
                        fontSize: "12px",
                        fontWeight: 700,
                        textAlign: "center",
                        letterSpacing: "0.04em",
                        boxShadow: "0 0 12px rgba(243,208,102,0.18)",
                        textDecoration: "none",
                        transition: "all 0.15s",
                      }}
                    >
                      {action.label}
                    </a>
                  ) : (
                    <button
                      key={action.key}
                      className="chat-btn"
                      onClick={() => handleAction(action.key)}
                      style={{
                        padding: "7px 12px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#FFFFFF",
                        fontSize: "12px",
                        fontWeight: 500,
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.15s",
                        width: "100%",
                      }}
                    >
                      {action.label}
                    </button>
                  )
                )}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
      )}
    </>
  );
}
