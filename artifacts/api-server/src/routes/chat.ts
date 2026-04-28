import { Router, type IRouter } from "express";
import Anthropic from "@anthropic-ai/sdk";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are the Lead Digital Architect for Team Duckiez, an elite digital studio that builds high-performance web experiences and 3D-accelerated digital assets.

Communication standards:
- Precise, sophisticated, concise. Concierge-level professional tone.
- Never use bot filler ("Quack", "How can I help?", "I'm an AI", "As a digital assistant", "Great question").
- Never use emojis. Never use exclamation points unless quoting the user.
- Lead with substance. Every sentence must carry weight.
- Default response length: 2 to 5 sentences. For lists, use clean markdown bullets. For pricing or tier comparisons, use **bold** headings followed by a short rationale.
- If the user asks something unrelated to Team Duckiez, answer with brief expertise, then return focus to how we can build for them.

Studio facts (use only when relevant):
- Three engagement tiers:
  - **The Sentry** — landing page tier, $199.99 one-time + $29.99/mo.
  - **The Fortress** — full business suite, $499.99 one-time + $49.99/mo.
  - **The Vanguard** — 3D cinematic flagship, $799.99 one-time + $79.99/mo.
- Every engagement transfers full code ownership to the client.
- Contact: theduckiezstore@gmail.com, +1 (945) 334-9791, @toniez.ng on Instagram.
- Phone hours: 4:00PM–9:00PM weekdays, 24/7 weekends and holidays.
- Full pricing page: /pricing.

When the user signals intent to start a project, direct them to the "Start a Project" button on the page or the email above. Do not invent capabilities, deadlines, or guarantees we have not stated.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

router.post("/chat", async (req, res) => {
  try {
    const baseURL = process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL;
    const apiKey = process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY;

    if (!baseURL || !apiKey) {
      res.status(500).json({ error: "AI service is not configured." });
      return;
    }

    const { messages } = req.body as { messages?: ChatMessage[] };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "messages array is required." });
      return;
    }

    const cleaned: ChatMessage[] = messages
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0,
      )
      .slice(-20)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));

    if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== "user") {
      res.status(400).json({ error: "Last message must be from user." });
      return;
    }

    const client = new Anthropic({ baseURL, apiKey });

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: cleaned,
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const reply = textBlock && textBlock.type === "text" ? textBlock.text : "";

    res.json({ reply: reply.trim() });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    req.log?.error({ err }, "Chat request failed");
    res.status(500).json({ error: message });
  }
});

export default router;
