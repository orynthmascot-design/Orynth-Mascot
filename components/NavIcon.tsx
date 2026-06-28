import type { DocSectionId } from "@/lib/docs";

const iconProps = {
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function NavIcon({ id }: { id: DocSectionId }) {
  switch (id) {
    case "overview":
      return (
        <svg {...iconProps}>
          <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" />
        </svg>
      );
    case "features":
      return (
        <svg {...iconProps}>
          <path d="M12 3l1.2 3.6L17 8l-3.8 1.4L12 13l-1.2-3.6L7 8l3.8-1.4L12 3Z" />
          <path d="M5 16l.8 2.2L8 19l-2.2.8L5 22l-.8-2.2L2 19l2.2-.8L5 16Z" />
          <path d="M19 14l.6 1.8L21.4 17l-1.8.6L19 19.4l-.6-1.8L16.6 17l1.8-.6L19 14Z" />
        </svg>
      );
    case "how-it-works":
      return (
        <svg {...iconProps}>
          <circle cx="6" cy="6" r="2.25" />
          <circle cx="18" cy="6" r="2.25" />
          <circle cx="12" cy="18" r="2.25" />
          <path d="M7.8 7.5 10.5 16M16.2 7.5 13.5 16M8 6h8" />
        </svg>
      );
    case "creator-markets":
      return (
        <svg {...iconProps}>
          <path d="M4 18V6l8-3 8 3v12l-8 3-8-3Z" />
          <path d="M12 9v12M4 6l8 3 8-3" />
        </svg>
      );
    case "founders":
      return (
        <svg {...iconProps}>
          <path d="M12 3v4M12 17v4M5 8l3 2M16 14l3 2M5 16l3-2M16 10l3-2" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "users":
      return (
        <svg {...iconProps}>
          <path d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-1A3.5 3.5 0 0 0 8 17.5V19" />
          <circle cx="12" cy="8" r="3" />
          <path d="M4 19v-1a3 3 0 0 1 2.2-2.9M20 19v-1a3 3 0 0 0-2.2-2.9" />
        </svg>
      );
    case "ecosystem":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "assistant":
      return (
        <svg {...iconProps}>
          <rect x="5" y="7" width="14" height="11" rx="2.5" />
          <path d="M9 4.5h6M12 4.5V7" />
          <circle cx="9.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
          <path d="M9.5 16h5" />
        </svg>
      );
  }
}
