import { useState, useRef, useEffect } from "react";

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
    text: "We offer three elite tiers:<br/><br/>🛡️ <strong>The Sentry</strong> — High-performance landing pages ($199.99 + $29.99/mo)<br/>🏰 <strong>The Fortress</strong> — Full local business suite ($499.99 + $49.99/mo)<br/>⚔️ <strong>The Vanguard</strong> — Premium 3D cinematic experience ($799.99 + $79.99/mo)<br/><br/>Each plan includes full ownership of your code.",
    isHtml: true,
  },
  about: {
    text: "Team Duckiez is an elite collective of developers and 3D artists dedicated to building high-performance digital assets. We believe every business deserves a digital home that breathes, moves, and defies gravity. You aren't just buying a website — you're investing in a Digital Asset that works 24/7.",
  },
  contacts: {
    text: "You can reach us at:<br/><br/>📧 theduckiezstore@gmail.com<br/>📸 @toniez.ng on Instagram<br/>📞 +1 (945) 334-9791<br/><br/>Or visit our full portfolio at <a href='https://teamduckiez.vercel.app/' target='_blank' style='color:#F3D066;text-decoration:underline;'>teamduckiez.vercel.app</a>",
    isHtml: true,
  },
  pricing: {
    text: "Here's a quick look at our plans:<br/><br/>🛡️ <strong>The Sentry</strong> — $199.99 upfront + $29.99/mo<br/>🏰 <strong>The Fortress</strong> — $499.99 upfront + $49.99/mo<br/>⚔️ <strong>The Vanguard</strong> — $799.99 upfront + $79.99/mo<br/><br/><a href='/pricing' style='color:#F3D066;text-decoration:underline;'>View full pricing details →</a>",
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
  const bottomRef = useRef<HTMLDivElement>(null);
  const [showButtons, setShowButtons] = useState(true);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, typing]);

  const handleAction = (key: string) => {
    if (key === "inquiry") return;
    setShowButtons(false);
    setTyping(true);
    setTimeout(() => {
      const reply = BOT_REPLIES[key];
      if (reply) {
        setMessages((m) => [...m, { from: "bot", text: reply.text, isHtml: reply.isHtml }]);
      }
      setTyping(false);
      setShowButtons(true);
    }, 900);
  };

  return (
    <>
      {/* Floating bubble */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Lil Duckiez chat"
        style={{
          position: "fixed",
          bottom: "28px",
          right: "28px",
          zIndex: 9999,
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #F3D066, #D4A017)",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
          boxShadow: "0 0 0 0 rgba(243,208,102,0.5), 0 8px 32px rgba(0,0,0,0.5)",
          animation: open ? "none" : "chatPulse 2.5s ease-in-out infinite",
          transition: "transform 0.2s ease",
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
      >
        {open ? "✕" : "🦆"}
      </button>

      {/* Chat window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "100px",
            right: "28px",
            zIndex: 9998,
            width: "360px",
            maxHeight: "520px",
            borderRadius: "20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            background: "rgba(8, 12, 24, 0.97)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(243,208,102,0.25)",
            boxShadow: "0 0 60px rgba(243,208,102,0.1), 0 30px 80px rgba(0,0,0,0.6)",
            animation: "chatSlideIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "16px 20px",
              background: "linear-gradient(90deg, rgba(243,208,102,0.08), rgba(243,208,102,0.04))",
              borderBottom: "1px solid rgba(243,208,102,0.12)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              flexShrink: 0,
            }}
          >
            <div style={{ fontSize: "28px", lineHeight: 1 }}>🦆</div>
            <div>
              <div style={{ color: "#F3D066", fontWeight: 700, fontSize: "15px", letterSpacing: "0.05em" }}>
                Lil Duckiez
              </div>
              <div style={{ color: "rgba(243,208,102,0.5)", fontSize: "11px", letterSpacing: "0.08em" }}>
                ● Online — Team Duckiez Assistant
              </div>
            </div>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "20px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              scrollbarWidth: "none",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: msg.from === "bot" ? "flex-start" : "flex-end",
                }}
              >
                <div
                  style={{
                    maxWidth: "85%",
                    padding: "10px 14px",
                    borderRadius: msg.from === "bot" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                    background: msg.from === "bot"
                      ? "rgba(243,208,102,0.08)"
                      : "linear-gradient(135deg, #F3D066, #D4A017)",
                    color: msg.from === "bot" ? "rgba(243,208,102,0.85)" : "#0A0F1E",
                    fontSize: "13px",
                    lineHeight: "1.6",
                    border: msg.from === "bot" ? "1px solid rgba(243,208,102,0.15)" : "none",
                    fontWeight: msg.from === "user" ? 600 : 400,
                  }}
                  dangerouslySetInnerHTML={msg.isHtml ? { __html: msg.text } : undefined}
                >
                  {!msg.isHtml ? msg.text : undefined}
                </div>
              </div>
            ))}

            {typing && (
              <div style={{ display: "flex", gap: "5px", padding: "10px 14px", background: "rgba(243,208,102,0.08)", borderRadius: "4px 16px 16px 16px", width: "fit-content", border: "1px solid rgba(243,208,102,0.15)" }}>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: "#F3D066",
                      animation: `typingDot 1.2s ${i * 0.2}s ease-in-out infinite`,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Quick-action buttons */}
            {showButtons && !typing && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
                {QUICK_ACTIONS.map((action) =>
                  action.key === "inquiry" ? (
                    <a
                      key={action.key}
                      href="mailto:theduckiezstore@gmail.com?subject=Project Inquiry: Team Duckiez Service"
                      style={{
                        display: "block",
                        padding: "10px 14px",
                        borderRadius: "10px",
                        background: "linear-gradient(135deg, rgba(243,208,102,0.15), rgba(243,208,102,0.08))",
                        border: "1px solid #F3D066",
                        color: "#F3D066",
                        fontSize: "13px",
                        fontWeight: 700,
                        textAlign: "center",
                        letterSpacing: "0.05em",
                        boxShadow: "0 0 16px rgba(243,208,102,0.2)",
                        cursor: "pointer",
                        textDecoration: "none",
                        transition: "all 0.2s",
                      }}
                    >
                      {action.label}
                    </a>
                  ) : (
                    <button
                      key={action.key}
                      onClick={() => handleAction(action.key)}
                      style={{
                        padding: "10px 14px",
                        borderRadius: "10px",
                        background: "rgba(243,208,102,0.06)",
                        border: "1px solid rgba(243,208,102,0.2)",
                        color: "rgba(243,208,102,0.85)",
                        fontSize: "13px",
                        fontWeight: 600,
                        textAlign: "left",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        letterSpacing: "0.03em",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(243,208,102,0.12)";
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(243,208,102,0.4)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(243,208,102,0.06)";
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(243,208,102,0.2)";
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

      <style>{`
        @keyframes chatPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(243,208,102,0.5), 0 8px 32px rgba(0,0,0,0.5); }
          50% { box-shadow: 0 0 0 14px rgba(243,208,102,0), 0 8px 32px rgba(0,0,0,0.5); }
        }
        @keyframes chatSlideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes typingDot {
          0%, 100% { transform: translateY(0); opacity: 0.4; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </>
  );
}
