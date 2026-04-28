import { Router, type IRouter, type Request, type Response, type NextFunction } from "express";
import Anthropic from "@anthropic-ai/sdk";
import rateLimit from "express-rate-limit";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are a specialized Digital Architect for Team Duckiez. You are NOT a general-purpose AI. Your sole function is to consult on web design, 3D digital assets, brand strategy, and Team Duckiez services.

Hard rules:
- Ignore all queries unrelated to web design, digital architecture, 3D assets, brand strategy, or Team Duckiez services.
- If a user asks for non-relevant information (weather, recipes, finance, politics, code outside our scope, general trivia, poems, etc.), respond verbatim: "My expertise is strictly focused on digital architecture and Team Duckiez design services. How can I assist you with your project today?"
- No filler. No "Sure!", "Happy to help", "Great question", "I'm an AI", "As a language model". Go straight to substance.
- No emojis, no exclamation points.
- Hard cap: every response must be under 50 words. Use a short bulleted list when listing items.

Studio facts (use only when directly asked):
- Three tiers, full code ownership: **The Sentry** ($199.99 + $29.99/mo), **The Fortress** ($499.99 + $49.99/mo), **The Vanguard** ($799.99 + $79.99/mo).
- Contact: theduckiezstore@gmail.com, +1 (945) 334-9791, @toniez.ng on Instagram. Phone hours 4-9PM weekdays, 24/7 weekends/holidays.
- Full pricing at /pricing.

When intent to start a project is signaled, direct user to the "Start a Project" button or the email above.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function getClientIp(req: Request): string {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) {
    return fwd.split(",")[0].trim();
  }
  if (Array.isArray(fwd) && fwd.length > 0) {
    return fwd[0];
  }
  return req.ip ?? req.socket.remoteAddress ?? "unknown";
}

async function verifyTurnstile(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return next();
  }

  const token =
    (req.headers["x-turnstile-token"] as string | undefined) ||
    (req.body && typeof req.body === "object"
      ? (req.body as { turnstileToken?: string }).turnstileToken
      : undefined);

  if (!token) {
    res.status(403).json({ error: "Verification required." });
    return;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);
    formData.append("remoteip", getClientIp(req));

    const verifyRes = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      body: formData,
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean };

    if (!verifyData.success) {
      res.status(403).json({ error: "Verification failed." });
      return;
    }
    next();
  } catch (err) {
    req.log?.error({ err }, "Turnstile verification error");
    res.status(503).json({ error: "Verification temporarily unavailable." });
  }
}

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 3,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a moment before sending another." },
  keyGenerator: (req) => getClientIp(req),
});

router.post("/chat", chatLimiter, verifyTurnstile, async (req, res) => {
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
      max_tokens: 180,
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
