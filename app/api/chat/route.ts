import { NextResponse } from "next/server";
import OpenAI from "openai";
import { systemPrompt } from "@/lib/orynth";

const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

const DEMO_REPLIES: Record<string, string> = {
  "what is orynth":
    "Orynth is a launch platform for products. Founders showcase what they're building, grow communities, and monetize through creator markets. Users discover early-stage products, follow builders, join chats, and support projects from day one. Tagline: List your product and earn.",
  "how do i list my product":
    "Go to orynth.dev and submit your project via the project submission flow. You'll create a launch page, add details about your product, and publish to the Orynth community. Once live, users can discover, follow, and support your project.",
  "what are creator markets":
    "Creator markets on Orynth let founders monetize through project coins and community-backed support. Supporters can engage with launches financially from day one, giving builders new revenue streams alongside visibility and feedback.",
  "how can users support projects":
    "Users can browse trending launches, follow builders, join product chats, and participate in creator markets. Your wallet and notifications on Orynth keep track of the projects you back and updates from founders you follow.",
};

function demoReply(message: string): string {
  const key = message.toLowerCase().trim();
  for (const [pattern, reply] of Object.entries(DEMO_REPLIES)) {
    if (key.includes(pattern)) return reply;
  }
  return "I'm running in demo mode — add your OPENAI_API_KEY to .env.local for full AI answers. Meanwhile: Orynth helps founders launch products and build communities. Visit https://www.orynth.dev/ to explore or list your own product.";
}

export async function GET() {
  return NextResponse.json({
    configured: Boolean(process.env.OPENAI_API_KEY),
  });
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array required" },
        { status: 400 },
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      const lastUser = [...messages]
        .reverse()
        .find((m: { role: string }) => m.role === "user");
      return NextResponse.json({
        reply: demoReply(lastUser?.content || ""),
        demo: true,
      });
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.6,
      max_tokens: 1200,
    });

    const reply =
      completion.choices[0]?.message?.content ||
      "Sorry, I couldn't generate a response.";

    return NextResponse.json({ reply, demo: false });
  } catch (err) {
    console.error("[chat]", err);
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
