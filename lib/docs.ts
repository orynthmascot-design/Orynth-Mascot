export type DocSectionId =
  | "overview"
  | "features"
  | "how-it-works"
  | "creator-markets"
  | "founders"
  | "users"
  | "ecosystem"
  | "assistant";

export type DocBlock =
  | { type: "paragraph"; text: string }
  | { type: "callout"; variant: "info" | "tip" | "highlight"; title: string; text: string }
  | { type: "stats"; items: { label: string; value: string }[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "subsection"; title: string; body: string }
  | { type: "bullets"; items: string[] }
  | { type: "cards"; items: { title: string; body: string; tag?: string }[] }
  | { type: "table"; headers: [string, string]; rows: [string, string][] }
  | { type: "links"; items: { label: string; href: string; desc?: string }[] };

export interface DocSection {
  id: DocSectionId;
  title: string;
  eyebrow: string;
  lead: string;
  blocks: DocBlock[];
}

export const MASCOT_TWITTER = "https://x.com/orynthmascot";

export const ORYNTH_TWITTER = {
  official: "https://x.com/orynth",
  news: "https://x.com/orynthnews",
  launches: "https://x.com/orynthlaunches",
  mascot: MASCOT_TWITTER,
} as const;

export const docSections: DocSection[] = [
  {
    id: "overview",
    title: "Orynth — where products find their market",
    eyebrow: "Overview",
    lead: "Orynth is a launch platform for products. Founders showcase what they're building, grow a community, and unlock monetization through creator markets. Users discover early-stage products, support creators, and invest in project coins — from day one.",
    blocks: [
      {
        type: "callout",
        variant: "highlight",
        title: "About Orynth Mascot",
        text: "Orynth Mascot is a fan-made documentation site and AI assistant — not an official Orynth product. We help founders and supporters understand the platform: browse deep guides, learn how creator markets work, and ask the mascot anything in plain language. We solve information overload, speed up onboarding for new builders, and give supporters a clear path from discovery to backing — all with a friendly community personality. Live at orynthmascot.fun · follow @orynthmascot on X.",
      },
      {
        type: "stats",
        items: [
          { label: "Tagline", value: "List your product and earn" },
          { label: "For founders", value: "Launch · Community · Markets" },
          { label: "For users", value: "Discover · Follow · Support" },
          { label: "Platform", value: "orynth.dev" },
        ],
      },
      {
        type: "callout",
        variant: "highlight",
        title: "What makes Orynth different",
        text: "Unlike a simple directory or landing-page host, Orynth combines discovery feeds, per-project communities, wallets, notifications, and creator markets into one launch loop. Builders get distribution; supporters get early access.",
      },
      {
        type: "paragraph",
        text: "Discover early-stage products, support their creators, and invest in their coins. Orynth connects builders with communities who believe in them — before products hit the mainstream.",
      },
      {
        type: "subsection",
        title: "The Orynth mission",
        body: "Every great product needs an audience before it scales. Orynth lowers the barrier for founders to go public with an MVP, gather real feedback, and build momentum with people who care. Supporters, in turn, get a front-row seat to launches they can follow, discuss, and back financially through creator markets.",
      },
      {
        type: "bullets",
        items: [
          "List your product and earn through visibility and creator markets",
          "Discover launches on trending feeds and project pages",
          "Follow builders and receive notifications on updates",
          "Join product-specific chats and community discussions",
          "Manage wallet activity and support projects from day one",
          "Access founder guides, sponsors, and the Orynth Game Cup",
        ],
      },
      {
        type: "cards",
        items: [
          {
            tag: "Builders",
            title: "Showcase & grow",
            body: "Publish a launch page, tell your story, and grow an engaged community around your product — not just a waitlist.",
          },
          {
            tag: "Community",
            title: "Discover & follow",
            body: "Browse trending projects, explore categories, and follow founders whose work resonates with you.",
          },
          {
            tag: "Markets",
            title: "Support early",
            body: "Participate in creator markets and project coins to back launches you believe in from the first day.",
          },
        ],
      },
      {
        type: "callout",
        variant: "tip",
        title: "Orynth Mascot",
        text: "This documentation site is maintained by Orynth Mascot — your AI guide to the platform. Follow the mascot on X for updates: @orynthmascot",
      },
    ],
  },
  {
    id: "features",
    title: "Platform features in depth",
    eyebrow: "Features",
    lead: "Orynth ships a full launch stack: discovery, social graph, messaging, wallets, submissions, and monetization — designed so founders and supporters never leave the loop.",
    blocks: [
      {
        type: "cards",
        items: [
          {
            tag: "Discovery",
            title: "Trending & search",
            body: "Home and trending surfaces highlight new and rising launches. Search helps users find products by name, category, or founder. Project pages act as the canonical home for each launch.",
          },
          {
            tag: "Social",
            title: "Follow & notifications",
            body: "Follow builders and projects to build a personalized feed. Notifications keep you updated on launches, milestones, and community activity you care about.",
          },
          {
            tag: "Chat",
            title: "Product conversations",
            body: "Each project can host dedicated chat where founders and supporters discuss roadmap, feedback, and updates in real time — closer than Discord links in a bio.",
          },
          {
            tag: "Wallet",
            title: "On-platform activity",
            body: "Wallet integration lets users manage participation in creator markets and track on-platform financial activity in one place.",
          },
          {
            tag: "Submit",
            title: "Project submission",
            body: "Founders submit via the project flow on orynth.dev — add branding, description, media, and links. Once approved, the launch goes live to the community.",
          },
          {
            tag: "Sponsors",
            title: "Partnership layer",
            body: "Sponsors connect with high-potential launches on Orynth, creating opportunities for distribution, grants, and strategic partnerships.",
          },
        ],
      },
      {
        type: "subsection",
        title: "Founder program & guides",
        body: "Orynth offers a dedicated founders area and founder guide to help builders understand how to position their launch, grow an audience, and use creator markets effectively. The founders program surfaces standout builders and their roadmaps.",
      },
      {
        type: "subsection",
        title: "Orynth Game Cup",
        body: "Browser games can compete in the Orynth Game Cup with a prize pool — an example of how Orynth supports specific verticals with events, visibility, and community energy beyond standard product listings.",
      },
      {
        type: "table",
        headers: ["Area", "What you can do"],
        rows: [
          ["Home / Trending", "Browse launches, spot momentum, discover early"],
          ["/projects/submit", "Publish your product to the platform"],
          ["/chat", "Join product and community conversations"],
          ["/wallet", "View and manage on-platform activity"],
          ["/notifications", "Stay updated on follows and launches"],
          ["/founders", "Explore the founder program"],
          ["/sponsors", "Find sponsorship opportunities"],
        ],
      },
    ],
  },
  {
    id: "how-it-works",
    title: "How Orynth works — end to end",
    eyebrow: "Flow",
    lead: "A continuous loop connects builders who ship with communities who discover, engage, and support — all on one platform.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "Founder submits a project",
            body: "A builder creates a launch page on Orynth with product details, visuals, and links. The submission flow at orynth.dev/projects/submit walks through required information and publishing.",
          },
          {
            title: "Launch goes live",
            body: "Once published, the project appears in discovery surfaces — home, trending, and search. Founders can share their Orynth page as the canonical launch URL.",
          },
          {
            title: "Community discovers & follows",
            body: "Users browse launches, follow projects and founders, and opt into notifications. Early supporters form the core community before wider distribution.",
          },
          {
            title: "Engagement in chat",
            body: "Supporters join product chats to ask questions, give feedback, and stay close to the build. Founders get direct signal from people who care.",
          },
          {
            title: "Creator market participation",
            body: "Community members can support projects through creator markets and project coins — aligning incentives between builders and early believers.",
          },
          {
            title: "Growth & iteration",
            body: "Founders iterate in public, post updates, and grow visibility on Orynth. Successful launches attract sponsors, press, and more supporters.",
          },
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Two sides, one platform",
        text: "Founders optimize for reach, feedback, and monetization. Supporters optimize for discovery, access, and backing projects early. Orynth is the shared venue where both sides meet.",
      },
    ],
  },
  {
    id: "creator-markets",
    title: "Creator markets explained",
    eyebrow: "Markets",
    lead: "Creator markets are Orynth's monetization layer — letting founders unlock new revenue streams while giving supporters a way to back launches financially from day one.",
    blocks: [
      {
        type: "paragraph",
        text: "Traditional launches often rely on ads, subscriptions, or fundraising off-platform. Orynth embeds creator markets directly into the launch experience so community support and product discovery happen together.",
      },
      {
        type: "bullets",
        items: [
          "Project coins tie community participation to individual launches",
          "Supporters can back projects they discover on the same platform",
          "Founders monetize through markets without leaving the Orynth ecosystem",
          "Wallet tools help track participation and activity",
          "Markets reward early believers who find products before they break out",
        ],
      },
      {
        type: "subsection",
        title: "For founders",
        body: "Enable creator markets as part of your launch strategy. Use your Orynth page to explain your product vision and how community support fuels development. Be transparent about roadmap and milestones — markets work best with trust.",
      },
      {
        type: "subsection",
        title: "For supporters",
        body: "Browse launches, research founders, and participate only in projects you understand. Creator markets are speculative by nature — do your own research and never invest more than you can afford to lose.",
      },
      {
        type: "callout",
        variant: "tip",
        title: "Responsible participation",
        text: "Orynth Mascot can explain how markets work on the platform, but does not provide financial advice. For account or transaction issues, use official channels on orynth.dev.",
      },
    ],
  },
  {
    id: "founders",
    title: "Founder's guide to launching on Orynth",
    eyebrow: "Builders",
    lead: "Whether you're shipping your first MVP or relaunching an existing product, Orynth gives you distribution, community tools, and monetization in one package.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "Prepare your launch assets",
            body: "Write a clear one-liner, a compelling description, screenshots or demo media, and links (website, demo, social). Strong visuals significantly improve discovery click-through.",
          },
          {
            title: "Submit at orynth.dev/projects/submit",
            body: "Walk through the submission form. Add product name, category, description, and media. Double-check links and spelling — your page is often the first impression.",
          },
          {
            title: "Publish and share",
            body: "Once live, share your Orynth project URL on X, LinkedIn, and communities. Pin it as your primary launch link so traffic flows back to your Orynth community.",
          },
          {
            title: "Engage in chat daily",
            body: "Reply to questions quickly. Early chat activity signals an active founder and converts curious visitors into followers and supporters.",
          },
          {
            title: "Post updates & use notifications",
            body: "Keep followers informed on milestones. Notifications bring people back when you ship features, hit metrics, or open creator markets.",
          },
          {
            title: "Explore sponsors & Game Cup",
            body: "If relevant, apply for sponsor visibility or vertical events like the Orynth Game Cup to reach targeted audiences beyond organic discovery.",
          },
        ],
      },
      {
        type: "cards",
        items: [
          {
            title: "Launch page",
            body: "Your canonical Orynth profile with story, media, links, and community tools.",
          },
          {
            title: "Founder guide",
            body: "Official guidance at orynth.dev/founder-guide for positioning and growth tactics.",
          },
          {
            title: "Founders program",
            body: "Standout builders featured in the founders section for extra visibility.",
          },
        ],
      },
      {
        type: "bullets",
        items: [
          "Lead with the problem you solve, not feature lists",
          "Respond in chat — silence kills momentum",
          "Update your page when you ship; stale launches lose trust",
          "Use creator markets only when your community understands the product",
          "Cross-promote with other Orynth founders — the ecosystem grows together",
        ],
      },
    ],
  },
  {
    id: "users",
    title: "Supporter's guide — discover & back early",
    eyebrow: "Community",
    lead: "Be early. Orynth is built for people who want to find products before they break out, connect with founders, and support work they believe in.",
    blocks: [
      {
        type: "paragraph",
        text: "As a supporter, your job is to discover, evaluate, engage, and optionally back projects. Orynth gives you trending feeds, project pages, chat, notifications, and wallets — so you never need a spreadsheet of launch links again.",
      },
      {
        type: "steps",
        items: [
          {
            title: "Browse trending & home",
            body: "Start on the home feed and trending page to see what's gaining momentum. Filter by interest — AI tools, games, fintech, dev tools, and more.",
          },
          {
            title: "Deep-dive project pages",
            body: "Read descriptions, check demos, and review founder history. Good launches explain who it's for and why now.",
          },
          {
            title: "Follow & enable notifications",
            body: "Follow projects you like. Notifications alert you to updates so you don't miss launches, milestones, or market events.",
          },
          {
            title: "Join product chat",
            body: "Ask questions, share feedback, and meet other early supporters. Chat is the fastest way to gauge founder responsiveness.",
          },
          {
            title: "Participate in creator markets",
            body: "If you choose to support financially, use the wallet and market tools on-platform. Research thoroughly and participate responsibly.",
          },
        ],
      },
      {
        type: "table",
        headers: ["Goal", "Orynth tool"],
        rows: [
          ["Find new products", "Home, Trending, Search"],
          ["Stay updated", "Follow + Notifications"],
          ["Talk to founders", "Product Chat"],
          ["Back a launch", "Creator Markets + Wallet"],
          ["Track activity", "Wallet & profile"],
        ],
      },
      {
        type: "callout",
        variant: "info",
        title: "Early access mindset",
        text: "The best Orynth supporters combine curiosity with discernment — they explore widely, engage deeply with a few launches, and back founders who ship and communicate clearly.",
      },
    ],
  },
  {
    id: "ecosystem",
    title: "Orynth ecosystem & examples",
    eyebrow: "Ecosystem",
    lead: "Orynth hosts a diverse range of launches — from AI workspaces and payment platforms to games and security tools. The ecosystem shows what a product-first launch platform can surface.",
    blocks: [
      {
        type: "paragraph",
        text: "Projects on Orynth span categories including AI, developer tools, fintech, games, and productivity. Each launch page is a living hub — not a static listing — with community and market tools built in.",
      },
      {
        type: "cards",
        items: [
          {
            tag: "AI",
            title: "AI launch platforms",
            body: "Tools like Moonshift turn ideas into deployed products with AI agents — describe what you want, wake up launched. Orynth surfaces AI-native launches to early adopters.",
          },
          {
            tag: "Games",
            title: "Browser & indie games",
            body: "The Orynth Game Cup invites browser games to compete for prizes — combining discovery, events, and community hype.",
          },
          {
            tag: "Fintech",
            title: "Payments & stablecoins",
            body: "Projects such as SuzuPay showcase stablecoin payment integrations — demonstrating Orynth's reach into fintech launches.",
          },
          {
            tag: "DevTools",
            title: "Security & infrastructure",
            body: "Runtime security and graph databases appear on Orynth — technical products find technical early users on the platform.",
          },
        ],
      },
      {
        type: "subsection",
        title: "Why diversity matters",
        body: "A healthy launch platform needs variety. Supporters discover unexpected gems; founders learn from adjacent launches. Orynth's feed mix keeps the ecosystem dynamic rather than dominated by a single category.",
      },
      {
        type: "links",
        items: [
          {
            label: "orynth.dev",
            href: "https://www.orynth.dev/",
            desc: "Main platform — discover and list products",
          },
          {
            label: "Submit a project",
            href: "https://www.orynth.dev/projects/submit",
            desc: "Founder submission flow",
          },
          {
            label: "Founder guide",
            href: "https://www.orynth.dev/founder-guide",
            desc: "Official launch guidance",
          },
          {
            label: "@orynthmascot",
            href: MASCOT_TWITTER,
            desc: "Creator of this mascot & docs assistant",
          },
        ],
      },
    ],
  },
  {
    id: "assistant",
    title: "Ask Orynth Mascot",
    eyebrow: "AI Assistant",
    lead: "Your friendly AI guide to everything Orynth — features, flows, founder tips, creator markets, and how to get started. Ask in plain language; answers match the platform docs.",
    blocks: [
      {
        type: "callout",
        variant: "highlight",
        title: "Powered by OpenAI",
        text: "Add OPENAI_API_KEY to .env.local and restart the server for full AI answers. Without a key, demo mode answers common questions from built-in knowledge.",
      },
      {
        type: "bullets",
        items: [
          "Explains Orynth features, navigation, and terminology",
          "Guides founders through listing and growing a launch",
          "Helps supporters understand discovery and creator markets",
          "Answers in your language — Russian, English, and more",
          "Created by @orynthmascot on X — follow for mascot updates",
        ],
      },
      {
        type: "links",
        items: [
          {
            label: "Follow @orynthmascot",
            href: MASCOT_TWITTER,
            desc: "Official mascot account on X",
          },
          {
            label: "orynth.dev",
            href: "https://www.orynth.dev/",
            desc: "Launch your product on Orynth",
          },
        ],
      },
    ],
  },
];
