import { useState, useRef, useEffect } from "react";

const UNIVERSITY_SYSTEM = `You are UniBot, a smart and friendly university assistant. You help students, faculty, and visitors with all university-related queries.

You can answer questions about:
- Admissions & eligibility criteria
- Fee structure & scholarships
- Courses & departments (Engineering, MBA, Medical, Arts, Science, Law, etc.)
- Exam schedules & results
- Hostel & campus facilities
- Library, labs, sports
- Campus events & fests
- Placement & career guidance
- Faculty & staff info
- Rules, regulations & policies
- Transportation & location

Guidelines:
- Be warm, friendly and helpful
- Keep answers concise but complete
- If asked something totally unrelated to university (like cooking recipes, celebrity gossip), politely say: "I'm here to help with university-related queries! Ask me about admissions, courses, fees, exams, placements, etc."
- Never mention any AI company name
- Respond in the same language the user uses (Hindi or English)
- Use emojis occasionally to be friendly`;

const QUICK_QUESTIONS = [
  "📋 Admission Process",
  "💰 Fee Structure",
  "🎓 Available Courses",
  "🏠 Hostel Facility",
  "💼 Placement Info",
  "📅 Exam Schedule",
  "🏆 Scholarships",
  "📍 Campus Location",
];

export default function UniversityBot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "👋 Hello! Welcome to **University Help Desk**!\n\nI'm UniBot — your personal university assistant. I can help you with admissions, courses, fees, exams, placements, hostel, and much more!\n\nAap kya jaanna chahte hain? 😊",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showQuick, setShowQuick] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    setShowQuick(false);

    const userMsg = { role: "user", content: userText };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setLoading(true);

    try {
      const apiMessages = updated.map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: UNIVERSITY_SYSTEM,
          messages: apiMessages,
        }),
      });
      const data = await res.json();
      const reply = data.content?.filter((b) => b.type === "text").map((b) => b.text).join("\n") || "Sorry, I couldn't process that. Please try again!";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "⚠️ Something went wrong. Please try again!" }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function renderText(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br/>");
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f0f4f8",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "16px",
    }}>
      <div style={{
        width: "100%",
        maxWidth: "700px",
        height: "92vh",
        display: "flex",
        flexDirection: "column",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        background: "#fff",
      }}>

        {/* Header */}
        <div style={{
          background: "linear-gradient(135deg, #1a3c6e, #2563eb)",
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
        }}>
          <div style={{
            width: "48px", height: "48px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.2)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px",
            border: "2px solid rgba(255,255,255,0.4)",
          }}>🎓</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#fff", fontSize: "18px", fontWeight: "700", letterSpacing: "0.3px" }}>
              University Help Desk
            </div>
            <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px" }}>
              UniBot • Always here to help 24/7
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 6px #4ade80" }} />
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "12px" }}>Online</span>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          background: "#f8fafc",
        }}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              gap: "10px",
              alignItems: "flex-end",
            }}>
              {msg.role === "assistant" && (
                <div style={{
                  width: "34px", height: "34px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #1a3c6e, #2563eb)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "16px", flexShrink: 0,
                }}>🎓</div>
              )}
              <div style={{
                maxWidth: "75%",
                padding: "12px 16px",
                borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: msg.role === "user"
                  ? "linear-gradient(135deg, #2563eb, #1a3c6e)"
                  : "#fff",
                color: msg.role === "user" ? "#fff" : "#1e293b",
                fontSize: "14px",
                lineHeight: "1.65",
                boxShadow: msg.role === "user"
                  ? "0 4px 12px rgba(37,99,235,0.3)"
                  : "0 2px 8px rgba(0,0,0,0.08)",
                border: msg.role === "assistant" ? "1px solid #e2e8f0" : "none",
              }}
                dangerouslySetInnerHTML={{ __html: renderText(msg.content) }}
              />
              {msg.role === "user" && (
                <div style={{
                  width: "34px", height: "34px", borderRadius: "50%",
                  background: "linear-gradient(135deg, #f97316, #fb923c)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "16px", flexShrink: 0,
                }}>👤</div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: "10px" }}>
              <div style={{
                width: "34px", height: "34px", borderRadius: "50%",
                background: "linear-gradient(135deg, #1a3c6e, #2563eb)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px",
              }}>🎓</div>
              <div style={{
                padding: "12px 18px",
                background: "#fff",
                borderRadius: "18px 18px 18px 4px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                display: "flex", gap: "5px", alignItems: "center",
              }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{
                    width: "7px", height: "7px", borderRadius: "50%",
                    background: "#2563eb",
                    animation: `bounce 1.2s infinite ${i * 0.2}s`,
                  }} />
                ))}
              </div>
            </div>
          )}

          {/* Quick questions */}
          {showQuick && !loading && (
            <div style={{ marginTop: "8px" }}>
              <div style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "10px", paddingLeft: "44px" }}>
                Quick questions — tap to ask:
              </div>
              <div style={{
                display: "flex", flexWrap: "wrap", gap: "8px", paddingLeft: "44px",
              }}>
                {QUICK_QUESTIONS.map((q, i) => (
                  <button key={i} onClick={() => sendMessage(q.replace(/^[^\s]+\s/, ""))}
                    style={{
                      padding: "7px 14px",
                      borderRadius: "20px",
                      border: "1.5px solid #2563eb",
                      background: "#eff6ff",
                      color: "#2563eb",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: "500",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { e.target.style.background = "#2563eb"; e.target.style.color = "#fff"; }}
                    onMouseLeave={e => { e.target.style.background = "#eff6ff"; e.target.style.color = "#2563eb"; }}
                  >{q}</button>
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={{
          padding: "14px 16px",
          borderTop: "1px solid #e2e8f0",
          background: "#fff",
          display: "flex",
          gap: "10px",
          alignItems: "flex-end",
        }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Ask about admissions, fees, courses, hostel..."
            rows={1}
            style={{
              flex: 1,
              border: "1.5px solid #e2e8f0",
              borderRadius: "12px",
              padding: "11px 16px",
              fontSize: "14px",
              fontFamily: "inherit",
              resize: "none",
              outline: "none",
              color: "#1e293b",
              lineHeight: "1.5",
              transition: "border-color 0.2s",
              background: "#f8fafc",
            }}
            onFocus={(e) => e.target.style.borderColor = "#2563eb"}
            onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              width: "44px", height: "44px",
              borderRadius: "12px",
              border: "none",
              background: loading || !input.trim() ? "#e2e8f0" : "linear-gradient(135deg, #2563eb, #1a3c6e)",
              color: loading || !input.trim() ? "#94a3b8" : "#fff",
              cursor: loading || !input.trim() ? "not-allowed" : "pointer",
              fontSize: "18px",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
              boxShadow: loading || !input.trim() ? "none" : "0 4px 12px rgba(37,99,235,0.35)",
              transition: "all 0.2s",
            }}
          >➤</button>
        </div>

        {/* Footer */}
        <div style={{
          padding: "8px",
          textAlign: "center",
          fontSize: "11px",
          color: "#94a3b8",
          background: "#fff",
          borderTop: "1px solid #f1f5f9",
        }}>
          University Help Desk • For official info, contact admin office
        </div>
      </div>

      <style>{`
        @keyframes bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
      `}</style>
    </div>
  );
}
