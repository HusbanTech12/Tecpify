import type OpenAI from "openai";
import { sanitizeChatMessages } from "@/lib/chat";
import { chatSystemPrompt } from "@/lib/chat-prompt";
import { createGroqClient, getGroqModel } from "@/lib/groq";

type GroqChatRequest = OpenAI.Chat.ChatCompletionCreateParamsStreaming & {
  include_reasoning?: boolean;
};

export const maxDuration = 30;

const WINDOW_MS = 60_000;
const MAX_PER_IP = 6;
const MAX_GLOBAL = 8;

type Bucket = { count: number; resetAt: number };

const ipBuckets = new Map<string, Bucket>();
let globalBucket: Bucket = { count: 0, resetAt: 0 };

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function takeToken(bucket: Bucket, limit: number, now: number): Bucket | null {
  const next = now >= bucket.resetAt ? { count: 0, resetAt: now + WINDOW_MS } : bucket;
  if (next.count >= limit) return null;
  return { count: next.count + 1, resetAt: next.resetAt };
}

function allowRequest(ip: string) {
  const now = Date.now();
  const nextGlobal = takeToken(globalBucket, MAX_GLOBAL, now);
  if (!nextGlobal) return false;

  const currentIp = ipBuckets.get(ip) ?? { count: 0, resetAt: 0 };
  const nextIp = takeToken(currentIp, MAX_PER_IP, now);
  if (!nextIp) return false;

  globalBucket = nextGlobal;
  ipBuckets.set(ip, nextIp);

  if (ipBuckets.size > 500) {
    for (const [key, bucket] of ipBuckets) {
      if (now >= bucket.resetAt) ipBuckets.delete(key);
    }
  }

  return true;
}

function jsonError(error: string, status: number) {
  return Response.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  const groq = createGroqClient();
  if (!groq) {
    return jsonError("The assistant is not configured yet. Please use the contact page.", 503);
  }

  if (!allowRequest(clientIp(request))) {
    return jsonError("The assistant is busy right now. Please wait a moment or use the contact page.", 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid JSON body.", 400);
  }

  const messages = sanitizeChatMessages(
    payload && typeof payload === "object" ? (payload as { messages?: unknown }).messages : null,
  );

  if (!messages) {
    return jsonError("Please send a valid chat message.", 400);
  }

  try {
    const requestBody: GroqChatRequest = {
      model: getGroqModel(),
      stream: true,
      temperature: 0.4,
      max_tokens: 700,
      reasoning_effort: "low",
      include_reasoning: false,
      messages: [{ role: "system", content: chatSystemPrompt }, ...messages],
    };

    const completion = await groq.chat.completions.create(requestBody);

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const text = chunk.choices[0]?.delta?.content ?? "";
            if (text) controller.enqueue(encoder.encode(text));
          }
          controller.close();
        } catch (error) {
          console.error("[chat] stream", error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("[chat]", error);
    const status =
      typeof error === "object" && error && "status" in error && error.status === 429 ? 429 : 502;
    return jsonError(
      status === 429
        ? "The assistant hit a rate limit. Please try again shortly or use the contact page."
        : "The assistant could not reply just now. Please use the contact page.",
      status,
    );
  }
}
