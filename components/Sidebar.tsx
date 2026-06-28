"use client";

import Image from "next/image";
import { NavIcon } from "@/components/NavIcon";
import { docSections, ORYNTH_TWITTER, type DocSectionId } from "@/lib/docs";

const navItems = docSections.map((s) => ({
  id: s.id,
  label: s.eyebrow,
}));

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
      <path
        fill="currentColor"
        d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
      />
    </svg>
  );
}

interface SidebarProps {
  active: DocSectionId;
  collapsed: boolean;
  onSelect: (id: DocSectionId) => void;
  onToggle: () => void;
}

export function Sidebar({ active, collapsed, onSelect, onToggle }: SidebarProps) {
  return (
    <aside className="sidebar" data-collapsed={collapsed || undefined}>
      <button
        type="button"
        className="sidebar-toggle"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
          {collapsed ? (
            <path
              fill="currentColor"
              d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
            />
          ) : (
            <path
              fill="currentColor"
              d="M14 6l1.41 1.41L10.83 12l4.58 4.59L14 18l-6-6z"
            />
          )}
        </svg>
      </button>

      <div className="sidebar-header">
        <div className="brand-lockup">
          <Image
            src="/mascot.png"
            alt="Orynth Mascot"
            width={48}
            height={64}
            className="brand-mascot"
            priority
          />
          <div className="sidebar-brand-text">
            <p className="brand-kicker">Orynth</p>
            <h1 className="brand-title">Mascot</h1>
          </div>
        </div>
        <p className="brand-tagline">List your product and earn</p>
      </div>

      <nav className="sidebar-nav" aria-label="Documentation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item${active === item.id ? " active" : ""}`}
            aria-current={active === item.id ? "page" : undefined}
            title={item.label}
            onClick={() => onSelect(item.id)}
          >
            <span className="nav-item-icon">
              <NavIcon id={item.id} />
            </span>
            <span className="nav-item-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <a
          href="https://www.orynth.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="external-link"
        >
          Open orynth.dev →
        </a>

        <div className="twitter-links twitter-links--official">
          <p className="twitter-links-heading">Orynth on X</p>
          <a
            href={ORYNTH_TWITTER.official}
            target="_blank"
            rel="noopener noreferrer"
            className="twitter-link"
            title="@orynth"
          >
            <XIcon />
            <span>@orynth</span>
          </a>
          <a
            href={ORYNTH_TWITTER.news}
            target="_blank"
            rel="noopener noreferrer"
            className="twitter-link"
            title="@orynthnews"
          >
            <XIcon />
            <span>@orynthnews</span>
          </a>
          <a
            href={ORYNTH_TWITTER.launches}
            target="_blank"
            rel="noopener noreferrer"
            className="twitter-link"
            title="@orynthlaunches"
          >
            <XIcon />
            <span>@orynthlaunches</span>
          </a>
        </div>

        <div className="fan-section">
          <p className="fan-section-note">
            This fan-made site is not affiliated with or endorsed by Orynth.
          </p>
          <a
            href={ORYNTH_TWITTER.mascot}
            target="_blank"
            rel="noopener noreferrer"
            className="twitter-link twitter-link--mascot"
            title="@orynthmascot"
          >
            <XIcon />
            <span>@orynthmascot</span>
          </a>
          <p className="creator-note">
            Created as a fan tribute by the Orynth Mascot community
          </p>
        </div>
      </div>
    </aside>
  );
}
