import React, { useState, useRef, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;

const SUGGESTIONS = [
  "What is your MERN stack experience?",
  "Tell me about the Meeting Automation project",
  "What auth methods have you implemented?",
  "Are you open to new opportunities?",
];

export default function ChatBot({ compact = false }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Akhila's AI assistant. I know her full resume — skills, experience, and projects. Ask me anything!",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState("");
  const [showSugg, setShowSugg] = useState(true);

  const histRef = useRef([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming, loading]);

  const send = async (text) => {
    const t = (text || input).trim();

    if (!t || loading) return;

    setInput("");
    setShowSugg(false);
    setLoading(true);
    setStreaming("");

    const newMsgs = [...messages, { role: "user", content: t }];

    setMessages(newMsgs);

    histRef.current = [
      ...histRef.current,
      { role: "user", content: t },
    ];

    try {
      const res = await fetch(`${API_URL}/api/chat/stream`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: histRef.current,
        }),
      });

      const reader = res.body.getReader();
      const dec = new TextDecoder();

      let full = "";

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        for (const line of dec.decode(value).split("\n")) {
          if (line.startsWith("data: ")) {
            const d = line.slice(6);

            if (d === "[DONE]") break;

            try {
              const p = JSON.parse(d);

              if (p.text) {
                full += p.text;
                setStreaming(full);
              }
            } catch {}
          }
        }
      }

      histRef.current = [
        ...histRef.current,
        { role: "assistant", content: full },
      ];

      setMessages([
        ...newMsgs,
        { role: "assistant", content: full },
      ]);

      setStreaming("");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Make sure the backend is running correctly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "var(--card-bg)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: compact ? "430px" : "500px",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "0.85rem 1.2rem",
          background: "var(--bg3)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "0.7rem",
        }}
      >
        <div
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "6px",
            background: "var(--rose-dim)",
            border: "1px solid rgba(232,160,168,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "0.62rem",
            color: "var(--rose)",
            flexShrink: 0,
          }}
        >
          AI
        </div>

        <div>
          <div
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "0.82rem",
              fontWeight: 700,
              color: "var(--text)",
            }}
          >
            Akhila's AI Assistant
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "0.65rem",
              color: "var(--green)",
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "var(--green)",
                display: "inline-block",
                animation: "pulse 2s infinite",
              }}
            />

            Llama 3 · Groq API
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.7rem",
          scrollbarWidth: "none",
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: "6px",
              alignItems: "flex-end",
              flexDirection:
                m.role === "user" ? "row-reverse" : "row",
              animation: "fadeUp 0.3s ease",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "4px",
                flexShrink: 0,
                background:
                  m.role === "user"
                    ? "var(--rose-dim)"
                    : "var(--bg3)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.52rem",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                color: "var(--rose)",
              }}
            >
              {m.role === "user" ? "U" : "AI"}
            </div>

            <div
              style={{
                maxWidth: "80%",
                padding: "0.6rem 0.9rem",
                borderRadius: "8px",
                fontSize: "0.81rem",
                lineHeight: 1.65,
                background:
                  m.role === "user"
                    ? "var(--rose)"
                    : "var(--bg3)",
                border:
                  m.role === "user"
                    ? "none"
                    : "1px solid var(--border)",
                color:
                  m.role === "user"
                    ? "white"
                    : "var(--text)",
                borderBottomRightRadius:
                  m.role === "user" ? "2px" : "8px",
                borderBottomLeftRadius:
                  m.role === "assistant" ? "2px" : "8px",
              }}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && streaming && (
          <div
            style={{
              display: "flex",
              gap: "6px",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "4px",
                background: "var(--bg3)",
                border: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.52rem",
                fontFamily: "Syne, sans-serif",
                fontWeight: 700,
                color: "var(--rose)",
                flexShrink: 0,
              }}
            >
              AI
            </div>

            <div
              style={{
                maxWidth: "80%",
                padding: "0.6rem 0.9rem",
                borderRadius: "8px",
                borderBottomLeftRadius: "2px",
                fontSize: "0.81rem",
                lineHeight: 1.65,
                background: "var(--bg3)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              {streaming}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {showSugg && (
        <div
          style={{
            padding: "0.5rem 1rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.4rem",
          }}
        >
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              style={{
                background: "var(--rose-dim)",
                border: "1px solid var(--border2)",
                color: "var(--rose)",
                borderRadius: "4px",
                padding: "0.28rem 0.75rem",
                fontSize: "0.67rem",
                fontFamily: "Syne, sans-serif",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div
        style={{
          padding: "0.7rem 0.85rem",
          borderTop: "1px solid var(--border)",
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
          background: "var(--bg2)",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask about skills, projects, experience..."
          disabled={loading}
          style={{
            flex: 1,
            background: "var(--bg3)",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            padding: "0.55rem 0.85rem",
            color: "var(--text)",
            fontFamily: "DM Sans, sans-serif",
            fontSize: "0.8rem",
            outline: "none",
          }}
        />

        <button
          onClick={() => send()}
          disabled={loading || !input.trim()}
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "6px",
            background: "var(--rose)",
            border: "none",
            color: "white",
            cursor: "pointer",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}