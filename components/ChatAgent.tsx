"use client";

import { useEffect, useRef, useState } from "react";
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

export function ChatAgent() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        `Hi! I'm ${ASSISTANT_NAME} — your AI guide to the Orynth platform. Ask me about listing products, creator markets, founder tips, or how supporters can discover and back launches. Follow @orynthmascot on X for updates!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiReady, setApiReady] = useState<boolean | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const skipAutoScrollRef = useRef(true);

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
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMessage: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `⚠️ ${msg}. Add your OpenAI API key to \`.env.local\` as \`OPENAI_API_KEY\` and restart the server.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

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

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`}>
            {msg.content}
          </div>
        ))}
        {loading && (
          <div className="chat-bubble assistant typing">Thinking…</div>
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
            disabled={loading}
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
          disabled={loading}
          autoComplete="off"
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}
