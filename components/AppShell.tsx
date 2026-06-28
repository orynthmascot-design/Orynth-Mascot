"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Sidebar } from "@/components/Sidebar";
import { DocContent } from "@/components/DocContent";
import { ChatAgent } from "@/components/ChatAgent";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { DocSectionId } from "@/lib/docs";

const SIDEBAR_KEY = "orynth-sidebar-collapsed";

export function AppShell() {
  const [active, setActive] = useState<DocSectionId>("overview");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(SIDEBAR_KEY);
    if (stored === "true") setCollapsed(true);
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => {
      document
        .getElementById("doc-section-top")
        ?.scrollIntoView({ behavior: "instant", block: "start" });
    });
  }, [active]);

  const handleToggle = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(SIDEBAR_KEY, String(next));
      return next;
    });
  }, []);

  const handleSelect = useCallback((id: DocSectionId) => {
    setActive(id);
  }, []);

  return (
    <>
      <div className="bg-mesh" aria-hidden />

      <div className={`app-shell${collapsed ? " sidebar-collapsed" : ""}`}>
        <Sidebar
          active={active}
          collapsed={collapsed}
          onSelect={handleSelect}
          onToggle={handleToggle}
        />

        <main className="main-content">
          <div className="main-content-body">
            {active === "overview" && (
              <ScrollReveal variant="fade-down">
                <section className="doc-hero" aria-label="Orynth Mascot AI Agent">
                  <Image
                    src="/banner.jpg"
                    alt="Orynth Mascot — AI Agent. Your AI agent in the DeFi world."
                    width={1500}
                    height={500}
                    className="doc-hero-banner"
                    priority
                  />
                  <div className="doc-hero-actions">
                    <button
                      type="button"
                      className="doc-cta"
                      onClick={() => handleSelect("features")}
                    >
                      Browse the documentation
                      <span aria-hidden>→</span>
                    </button>
                    <button
                      type="button"
                      className="doc-cta doc-cta--ghost"
                      onClick={() => handleSelect("assistant")}
                    >
                      Ask the AI assistant
                    </button>
                  </div>
                </section>
              </ScrollReveal>
            )}
            <DocContent key={active} sectionId={active} />
            {active === "assistant" && <ChatAgent />}
          </div>
          <div className="fan-disclaimer-banner" role="note">
            <p className="fan-disclaimer-title">FAN PROJECT</p>
            <p className="fan-disclaimer-text">
              This is a fan-made project and is not an official Orynth product.
              Not affiliated with or endorsed by Orynth.
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
