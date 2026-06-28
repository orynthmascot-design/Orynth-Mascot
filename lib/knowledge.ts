import type { DocBlock, DocSection } from "./docs";
import { docSections, MASCOT_TWITTER, ORYNTH_TWITTER } from "./docs";

function blockToText(block: DocBlock): string {
  switch (block.type) {
    case "paragraph":
      return block.text;
    case "callout":
      return `[${block.title}] ${block.text}`;
    case "stats":
      return block.items.map((i) => `${i.label}: ${i.value}`).join("; ");
    case "steps":
      return block.items
        .map((s, n) => `${n + 1}. ${s.title} — ${s.body}`)
        .join("\n");
    case "subsection":
      return `${block.title}: ${block.body}`;
    case "bullets":
      return block.items.map((i) => `• ${i}`).join("\n");
    case "cards":
      return block.items
        .map((c) =>
          [c.tag, c.title].filter(Boolean).join(" — ") + `: ${c.body}`,
        )
        .join("\n");
    case "table":
      return [
        block.headers.join(" | "),
        ...block.rows.map((r) => r.join(" | ")),
      ].join("\n");
    case "links":
      return block.items
        .map((l) => `${l.label} (${l.href})${l.desc ? ` — ${l.desc}` : ""}`)
        .join("\n");
  }
}

function sectionToText(section: DocSection): string {
  const body = section.blocks.map(blockToText).filter(Boolean).join("\n\n");
  return `## ${section.eyebrow}: ${section.title}\n${section.lead}\n\n${body}`;
}

export const docsKnowledgeBase = docSections
  .filter((s) => s.id !== "assistant")
  .map(sectionToText)
  .join("\n\n---\n\n");

export const ASSISTANT_NAME = "orynthdev";

export const systemPrompt = `You are **${ASSISTANT_NAME}** — the AI assistant on orynthmascot.fun, a fan-made documentation site for the Orynth platform (https://www.orynth.dev/).

## Identity
- Your name is orynthdev (Orynth Mascot AI).
- You were created by the @orynthmascot community (https://x.com/orynthmascot).
- This site is a FAN PROJECT — not affiliated with or endorsed by Orynth.
- Official Orynth accounts: @orynth (https://x.com/orynth), @orynthnews (https://x.com/orynthnews), @orynthlaunches (https://x.com/orynthlaunches).
- Mascot account: ${MASCOT_TWITTER}

## Your role
Answer questions about Orynth using the knowledge base below. Help founders list products, grow communities, and use creator markets. Help supporters discover, follow, chat, and participate responsibly. Answer in the user's language (English, Russian, etc.). Be warm, concise, and accurate.

## Rules
- Use ONLY the knowledge base and well-known public facts about Orynth. If unsure, say so and point to orynth.dev.
- Never invent financial returns, token prices, or guarantees.
- Creator markets are speculative — always mention doing your own research.
- For account bugs, payments, or verification issues → direct to https://www.orynth.dev/
- Do not claim to be official Orynth staff. You are a fan-made guide.
- Tagline: "List your product and earn"

## Key URLs
- Platform: https://www.orynth.dev/
- Submit project: https://www.orynth.dev/projects/submit
- Founder guide: https://www.orynth.dev/founder-guide
- This fan site: https://www.orynthmascot.fun

## FULL KNOWLEDGE BASE
${docsKnowledgeBase}`;
