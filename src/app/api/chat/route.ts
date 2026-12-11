import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt, createLocalReply, type ChatLanguage, type ChatMessage } from "@/lib/chatbot";

export const runtime = "nodejs";

const WINDOW_MS = 60_000;
const REQUEST_LIMIT = 12;
const requestLog = new Map<string, number[]>();

function isLanguage(value: unknown): value is ChatLanguage {
  return value === "en" || value === "ms" || value === "zh";
}

function isMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (item.role === "user" || item.role === "assistant")
    && typeof item.content === "string"
    && item.content.trim().length > 0
    && item.content.length <= 1_200;
}

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (requestLog.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  requestLog.set(key, recent);
  return recent.length > REQUEST_LIMIT;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

async function getProviderErrorCategory(response: Response) {
  const body: unknown = await response.json().catch((error: unknown) => {
    if (!(error instanceof SyntaxError)) throw error;
    return null;
  });
  if (!isRecord(body) || !isRecord(body.error)) return "unclassified";
  for (const value of [body.error.code, body.error.type]) {
    switch (value) {
      case "model_not_found":
      case "model_not_supported":
      case "unsupported_parameter":
      case "unsupported_value":
      case "context_length_exceeded":
      case "invalid_request_error":
        return value;
    }
  }
  return "unclassified";
}

function getResponsesText(output: unknown) {
  if (!Array.isArray(output)) return "";

  const text: string[] = [];
  for (const item of output) {
    if (!isRecord(item) || item.type !== "message" || item.role !== "assistant" || !Array.isArray(item.content)) continue;
    for (const part of item.content) {
      if (isRecord(part) && part.type === "output_text" && typeof part.text === "string" && part.text.trim()) {
        text.push(part.text.trim());
      }
    }
  }
  return text.join("\n\n");
}

async function requestConfiguredProvider(messages: ChatMessage[], language: ChatLanguage) {
  const endpoint = process.env.AI_CHAT_API_URL;
  const apiKey = process.env.AI_CHAT_API_KEY;
  const model = process.env.AI_CHAT_MODEL;
  if (!endpoint || !apiKey || !model) return null;

  const useResponses = /\/responses\/?$/.test(new URL(endpoint).pathname);
  const systemPrompt = buildSystemPrompt(language);
  const history = messages.map(({ role, content }) => ({ role, content }));
  const payload = useResponses
    ? { model, instructions: systemPrompt, input: history, store: false }
    : {
        model,
        messages: [{ role: "system", content: systemPrompt }, ...history],
        temperature: 0.35,
        max_tokens: 700,
      };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
      redirect: "manual",
    });

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      throw new Error(`AI provider returned ${response.status} (unexpected_redirect)`);
    }

    const mediaType = response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
    if (mediaType === "text/html" || mediaType === "application/xhtml+xml") {
      throw new Error(`AI provider returned ${response.status} (html_response)`);
    }

    if (!response.ok) {
      const category = await getProviderErrorCategory(response);
      throw new Error(`AI provider returned ${response.status} (${category})`);
    }

    const data = await response.json().catch((error: unknown) => {
      if (!(error instanceof SyntaxError)) throw error;
      throw new Error(`AI provider returned ${response.status} (invalid_json)`);
    }) as {
      choices?: { message?: { content?: unknown } }[];
      output_text?: unknown;
      output?: unknown;
    } | null;
    const completionText = useResponses ? undefined : data?.choices?.[0]?.message?.content;
    const content = completionText ?? data?.output_text;
    if (typeof content === "string" && content.trim()) return content.trim();

    const responsesText = useResponses ? getResponsesText(data?.output) : "";
    if (responsesText) return responsesText;
    throw new Error("AI provider returned an empty response");
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: NextRequest) {
  const client = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(client)) {
    return NextResponse.json({ error: "Too many messages. Please wait a minute and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const input = body as { messages?: unknown; language?: unknown };
  if (!Array.isArray(input.messages) || input.messages.length === 0 || input.messages.length > 10 || !input.messages.every(isMessage) || !isLanguage(input.language)) {
    return NextResponse.json({ error: "Invalid chat request." }, { status: 400 });
  }

  const messages = input.messages as ChatMessage[];
  const lastMessage = messages.at(-1);
  if (!lastMessage || lastMessage.role !== "user") {
    return NextResponse.json({ error: "The final message must come from the visitor." }, { status: 400 });
  }

  try {
    const providerReply = await requestConfiguredProvider(messages, input.language);
    if (providerReply !== null) {
      return NextResponse.json({ message: providerReply, source: "ai" });
    }
  } catch (error) {
    console.error("Chat provider request failed; using the built-in guide", error);
  }

  return NextResponse.json({
    message: createLocalReply(lastMessage.content, input.language),
    source: "site-guide",
  });
}
