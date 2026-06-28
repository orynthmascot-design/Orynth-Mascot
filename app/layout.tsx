import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://orynthmascot.fun"),
  title: "Orynth Mascot — Documentation & AI Assistant",
  description:
    "Fan-made docs & AI assistant for Orynth. Learn the platform, explore creator markets, and chat with the mascot — not an official Orynth product.",
  openGraph: {
    title: "Orynth Mascot",
    description:
      "Fan-made documentation & AI guide for Orynth. Browse docs, ask the mascot, discover creator markets.",
    url: "https://orynthmascot.fun",
    siteName: "Orynth Mascot",
  },
  twitter: {
    card: "summary_large_image",
    site: "@orynthmascot",
  },
  other: {
    "ory-verify": "orynth-69cc7d4efed94290894eab833f1f5581",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
