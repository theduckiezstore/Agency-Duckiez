import { useState, useRef, useEffect, useCallback } from "react";
import DOMPurify from "dompurify";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INTRO: Message = {
  role: "assistant",
  content:
    "I'm the Lead Digital Architect at Team Duckiez. Tell me what you're building and I'll map the right path forward.",
};

const API_BASE = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/api`;

function renderMarkdown(text: string): string {
  const escape = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  const lines = escape(text).split("\n");
  const html: string[] = [];
  let inList = false;

  const inline = (s: string) =>
    s
      .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#F3D066;font-weight:600;">$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08);padding:1px 5px;border-radius:4px;font-size:0.92em;">$1</code>');

  for (const raw of lines) {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) {
      if (!inList) {
        html.push('<ul style="margin:6px 0 6px 0;padding-left:18px;list-style:disc;">');
        inList = true;
      }
      html.push(`<li style="margin:3px 0;">${inline(bullet[1])}</li>`);
    } else {
      if (inList) {
        html.push("</ul>");
        inList = false;
      }
      if (line === "") {
        html.push('<div style="height:6px;"></div>');
      } else {
        html.push(`<p style="margin:0;">${inline(line)}</p>`);
      }
    }
  }
  if (inList) html.push("</ul>");
  return html.join("");
}

export default function LilDuckiez() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INTRO]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    const el = scrollRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });
  }, [messages, pending, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || pending) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setPending(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      const reply =
        typeof data?.reply === "string" && data.reply.trim().length > 0
          ? data.reply.trim()
          : "I'm not able to respond right now. Reach the studio at theduckiezstore@gmail.com and we'll continue there.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Connection interrupted. Try again in a moment, or contact us at theduckiezstore@gmail.com.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }, [input, messages, pending]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      <style>{`
        @keyframes ld_pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(243,208,102,0.45), 0 8px 32px rgba(0,0,0,0.5); }
          70% { box-shadow: 0 0 0 12px rgba(243,208,102,0), 0 8px 32px rgba(0,0,0,0.5); }
        }
        @keyframes ld_in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ld_panel_in {
          from { opacity: 0; transform: translateY(16px) scale(0.985); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes ld_typing {
          0%, 80%, 100% { opacity: 0.25; transform: scale(0.85); }
          40% { opacity: 1; transform: scale(1); }
        }
        .ld-msg { animation: ld_in 0.36s cubic-bezier(0.22, 1, 0.36, 1); }
        .ld-scroll::-webkit-scrollbar { width: 6px; }
        .ld-scroll::-webkit-scrollbar-track { background: transparent; }
        .ld-scroll::-webkit-scrollbar-thumb { background: rgba(243,208,102,0.18); border-radius: 3px; }
        .ld-scroll { scrollbar-width: thin; scrollbar-color: rgba(243,208,102,0.18) transparent; -webkit-overflow-scrolling: touch; overscroll-behavior: contain; }
        .ld-launcher:hover { transform: scale(1.06); }
        .ld-send:hover:not(:disabled) { background: rgba(243,208,102,0.18) !important; color: #F3D066 !important; }
        .ld-send:disabled { opacity: 0.4; cursor: not-allowed; }
        .ld-input::placeholder { color: rgba(255,255,255,0.32); }
        @media (max-width: 480px) {
          .ld-panel { width: calc(100vw - 24px) !important; right: 12px !important; bottom: 80px !important; height: calc(100dvh - 120px) !important; max-height: 560px !important; }
        }
      `}</style>

      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="ld-launcher"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          zIndex: 9999,
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, rgba(243,208,102,0.95), rgba(212,160,23,0.95))",
          border: "1px solid rgba(255,255,255,0.18)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#0A0F1E",
          fontSize: "20px",
          fontWeight: 700,
          letterSpacing: "0.04em",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          animation: open ? "none" : "ld_pulse 2.6s ease-in-out infinite",
          transition: "transform 0.2s cubic-bezier(0.34,1.4,0.64,1)",
        }}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8.5 8.5 0 0 1-12.6 7.5L3 21l1.5-5.4A8.5 8.5 0 1 1 21 12z" />
          </svg>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          className="ld-panel"
          role="dialog"
          aria-label="Chat with the Lead Digital Architect"
          style={{
            position: "fixed",
            bottom: "84px",
            right: "20px",
            zIndex: 9998,
            width: "380px",
            height: "560px",
            maxHeight: "calc(100dvh - 120px)",
            display: "flex",
            flexDirection: "column",
            borderRadius: "18px",
            overflow: "hidden",
            background: "rgba(15, 20, 36, 0.55)",
            backdropFilter: "blur(18px) saturate(140%)",
            WebkitBackdropFilter: "blur(18px) saturate(140%)",
            border: "1px solid rgba(243,208,102,0.16)",
            boxShadow:
              "0 24px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04) inset",
            animation: "ld_panel_in 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
            fontFamily:
              "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "20px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              flexShrink: 0,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.32em",
                  textTransform: "uppercase",
                  color: "rgba(243,208,102,0.7)",
                  marginBottom: "3px",
                }}
              >
                Team Duckiez
              </div>
              <div
                style={{
                  color: "#FFFFFF",
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                }}
              >
                Lead Digital Architect
              </div>
            </div>
            <div
              aria-hidden
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#5BD9A2",
                boxShadow: "0 0 10px rgba(91,217,162,0.55)",
              }}
            />
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="ld-scroll"
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "24px 26px 12px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                className="ld-msg"
                style={{
                  display: "flex",
                  justifyContent:
                    msg.role === "user" ? "flex-end" : "flex-start",
                }}
              >
                {msg.role === "assistant" ? (
                  <div
                    style={{
                      maxWidth: "94%",
                      color: "rgba(255,255,255,0.92)",
                      fontSize: "14px",
                      lineHeight: 1.65,
                      letterSpacing: "0.005em",
                    }}
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(renderMarkdown(msg.content), {
                        ALLOWED_TAGS: ["p", "ul", "li", "strong", "code", "div", "br", "em"],
                        ALLOWED_ATTR: ["style"],
                      }),
                    }}
                  />
                ) : (
                  <div
                    style={{
                      maxWidth: "85%",
                      padding: "10px 14px",
                      borderRadius: "14px 14px 4px 14px",
                      background: "rgba(243,208,102,0.12)",
                      border: "1px solid rgba(243,208,102,0.22)",
                      color: "#FFFFFF",
                      fontSize: "14px",
                      lineHeight: 1.55,
                      letterSpacing: "0.005em",
                    }}
                  >
                    {msg.content}
                  </div>
                )}
              </div>
            ))}

            {pending && (
              <div
                className="ld-msg"
                style={{ display: "flex", gap: "5px", paddingTop: "2px" }}
                aria-label="Architect is composing"
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#F3D066",
                      animation: `ld_typing 1.3s ${i * 0.18}s ease-in-out infinite`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div
            style={{
              padding: "18px 22px 22px",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "8px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                padding: "8px 8px 8px 14px",
                transition: "border-color 0.2s ease",
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(243,208,102,0.35)";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  "rgba(255,255,255,0.08)";
              }}
            >
              <textarea
                ref={inputRef}
                className="ld-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask the architect…"
                rows={1}
                disabled={pending}
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  resize: "none",
                  color: "#FFFFFF",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  fontFamily: "inherit",
                  letterSpacing: "0.005em",
                  maxHeight: "120px",
                  padding: "6px 0",
                }}
              />
              <button
                onClick={send}
                disabled={pending || input.trim().length === 0}
                aria-label="Send message"
                className="ld-send"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "10px",
                  background: "rgba(243,208,102,0.08)",
                  border: "1px solid rgba(243,208,102,0.22)",
                  color: "rgba(243,208,102,0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "all 0.18s ease",
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
