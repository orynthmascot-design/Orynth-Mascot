"use client";

import type { DocBlock } from "@/lib/docs";
import { docSections, type DocSectionId } from "@/lib/docs";
import { ScrollReveal, type RevealVariant } from "@/components/ScrollReveal";

interface DocContentProps {
  sectionId: DocSectionId;
}

const BLOCK_VARIANTS: RevealVariant[] = [
  "fade-up",
  "fade-left",
  "fade-right",
  "scale",
  "fade-up",
  "blur",
];

function DocBlockView({
  block,
  index,
}: {
  block: DocBlock;
  index: number;
}) {
  const variant = BLOCK_VARIANTS[index % BLOCK_VARIANTS.length];
  const delay = (index % 4) * 80;

  const wrap = (node: React.ReactNode, extraClass = "") => (
    <ScrollReveal variant={variant} delay={delay} className={extraClass}>
      {node}
    </ScrollReveal>
  );

  switch (block.type) {
    case "paragraph":
      return wrap(<p className="doc-paragraph">{block.text}</p>);

    case "callout":
      return wrap(
        <div className={`doc-callout ${block.variant}`}>
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </div>,
      );

    case "stats":
      return (
        <div className="doc-stats">
          {block.items.map((item, i) => (
            <ScrollReveal
              key={item.label}
              variant="scale"
              delay={i * 100}
            >
              <div className="stat-card">
                <span className="stat-value">{item.value}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      );

    case "steps":
      return (
        <ol className="doc-steps">
          {block.items.map((step, i) => (
            <ScrollReveal
              key={step.title}
              as="li"
              variant={i % 2 === 0 ? "fade-left" : "fade-right"}
              delay={i * 90}
            >
              <span className="step-num">{i + 1}</span>
              <div>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      );

    case "subsection":
      return wrap(
        <section className="doc-subsection">
          <h3>{block.title}</h3>
          <p>{block.body}</p>
        </section>,
      );

    case "bullets":
      return (
        <ul className="doc-bullets">
          {block.items.map((bullet, i) => (
            <ScrollReveal key={bullet} as="li" variant="fade-up" delay={i * 60}>
              {bullet}
            </ScrollReveal>
          ))}
        </ul>
      );

    case "cards":
      return wrap(
        <div className="doc-grid">
          {block.items.map((card, i) => (
            <ScrollReveal
              key={card.title}
              variant={["fade-up", "fade-left", "fade-right", "scale"][i % 4] as RevealVariant}
              delay={i * 100}
            >
              <div className="doc-card">
                {card.tag && <span className="card-tag">{card.tag}</span>}
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>,
      );

    case "table":
      return wrap(
        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead>
              <tr>
                <th>{block.headers[0]}</th>
                <th>{block.headers[1]}</th>
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([a, b]) => (
                <tr key={a}>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );

    case "links":
      return wrap(
        <div className="doc-links">
          {block.items.map((link, i) => (
            <ScrollReveal key={link.href} variant="fade-right" delay={i * 80}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="doc-link-card"
              >
                <span className="link-label">{link.label}</span>
                {link.desc && <span className="link-desc">{link.desc}</span>}
                <span className="link-arrow">→</span>
              </a>
            </ScrollReveal>
          ))}
        </div>,
      );
  }
}

export function DocContent({ sectionId }: DocContentProps) {
  const section = docSections.find((s) => s.id === sectionId);

  if (!section) {
    return <p>Section not found.</p>;
  }

  return (
    <article className="doc-article" key={sectionId}>
      <ScrollReveal variant="fade-down">
        <header className="doc-header" id="doc-section-top">
          <span className="doc-eyebrow">{section.eyebrow}</span>
          <h2 className="doc-title">{section.title}</h2>
          <p className="doc-description">{section.lead}</p>
        </header>
      </ScrollReveal>

      <div className="doc-body">
        {section.blocks.map((block, i) => (
          <DocBlockView key={`${sectionId}-${i}`} block={block} index={i} />
        ))}
      </div>
    </article>
  );
}
