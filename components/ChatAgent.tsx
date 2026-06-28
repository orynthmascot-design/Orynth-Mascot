"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ASSISTANT_NAME } from "@/lib/knowledge";
import { MASCOT_TWITTER } from "@/lib/docs";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "What is Orynth?",
  "How do I list my product?",
  "What are creator markets?",
  "How can users support projects?",
];

const GREETING = `Hi! I'm ${ASSISTANT_NAME} — your AI guide to the Orynth platform. Ask me about listing products, creator markets, founder tips, or how supporters can discover and back launches. Follow @orynthmascot on X for updates!`;

export function ChatAgent() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: GREETING },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [apiReady, setApiReady] = useState<boolean | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const skipAutoScrollRef = useRef(true);

  const clearTyping = useCallback(() => {
    if (typingTimer.current) {
      clearInterval(typingTimer.current);
      typingTimer.current = null;
    }
  }, []);

  useEffect(() => () => clearTyping(), [clearTyping]);

  useEffect(() => {
    fetch("/api/chat")
      .then((r) => r.json())
      .then((d) => setApiReady(d.configured))
      .catch(() => setApiReady(false));
  }, []);

  useEffect(() => {
    if (skipAutoScrollRef.current) {
      skipAutoScrollRef.current = false;
      return;
    }
    const el = messagesRef.current;
    if (!el) return;
    const nearBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < 160;
    if (nearBottom || !isTyping) {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: isTyping ? "auto" : "smooth",
      });
    }
  }, [messages, loading, isTyping]);

  const typeOut = useCallback(
    (full: string) => {
      clearTyping();
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
      setIsTyping(true);

      const total = full.length;
      const tick = 16;
      const maxSteps = 150;
      const step = Math.max(1, Math.ceil(total / maxSteps));
      let i = 0;

      typingTimer.current = setInterval(() => {
        i += step;
        const slice = full.slice(0, Math.min(i, total));
        setMessages((prev) => {
          if (prev.length === 0) return prev;
          const next = prev.slice();
          next[next.length - 1] = { role: "assistant", content: slice };
          return next;
        });
        if (i >= total) {
          clearTyping();
          setIsTyping(false);
        }
      }, tick);
    },
    [clearTyping],
  );

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading || isTyping) return;

      const userMessage: Message = { role: "user", content: trimmed };
      const history = [...messages, userMessage];
      setMessages(history);
      setInput("");
      setLoading(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Request failed");
        setLoading(false);
        typeOut(data.reply);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Something went wrong";
        setLoading(false);
        typeOut(
          `⚠️ ${msg}. Add your OpenAI API key to \`.env.local\` as \`OPENAI_API_KEY\` and restart the server.`,
        );
      }
    },
    [loading, isTyping, messages, typeOut],
  );

  const busy = loading || isTyping;

  return (
    <section className="chat-panel">
      <div className="chat-mascot-hero">
        <Image
          src="/mascot-chat.png"
          alt="Orynth Mascot"
          width={140}
          height={186}
          className="chat-mascot-hero-img"
          priority
        />
      </div>

      <header className="chat-header">
        <div className="chat-header-left">
          <div>
            <h3>{ASSISTANT_NAME}</h3>
            <p>
              AI assistant ·{" "}
              <a href={MASCOT_TWITTER} target="_blank" rel="noopener noreferrer">
                @orynthmascot
              </a>
            </p>
          </div>
        </div>
        <span className={`status-pill${apiReady ? " ready" : ""}`}>
          {apiReady === null ? "…" : apiReady ? "API connected" : "Demo mode"}
        </span>
      </header>

      <div className="chat-messages" ref={messagesRef}>
        {messages.map((msg, i) => {
          const showCaret =
            isTyping &&
            i === messages.length - 1 &&
            msg.role === "assistant";
          return (
            <div key={i} className={`chat-bubble ${msg.role}`}>
              {msg.content}
              {showCaret && <span className="type-caret" aria-hidden />}
            </div>
          );
        })}
        {loading && (
          <div className="chat-bubble assistant typing" aria-label="Assistant is typing">
            <span className="typing-dots" aria-hidden>
              <span />
              <span />
              <span />
            </span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-starters">
        {STARTER_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            className="starter-chip"
            onClick={() => sendMessage(q)}
            disabled={busy}
          >
            {q}
          </button>
        ))}
      </div>

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Orynth…"
          disabled={busy}
          autoComplete="off"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}
