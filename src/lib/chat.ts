export const CHAT_MAX_MESSAGES = 12;
export const CHAT_MAX_CONTENT = 1200;

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export const chatWelcome =
  "Hi, I'm the Tecpify assistant. Ask about our services, process, or how to start a project.";

export const chatSuggestions = [
  "What services do you offer?",
  "How do I start a project?",
  "Do you work with clients outside Pakistan?",
] as const;

export function isChatRole(value: unknown): value is ChatRole {
  return value === "user" || value === "assistant";
}

export function sanitizeChatMessages(input: unknown): ChatMessage[] | null {
  if (!Array.isArray(input) || input.length === 0) return null;

  const cleaned: ChatMessage[] = [];

  for (const item of input.slice(-CHAT_MAX_MESSAGES)) {
    if (!item || typeof item !== "object") return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (!isChatRole(role) || typeof content !== "string") return null;

    const trimmed = content.trim();
    if (!trimmed || trimmed.length > CHAT_MAX_CONTENT) return null;
    cleaned.push({ role, content: trimmed });
  }

  if (cleaned[cleaned.length - 1]?.role !== "user") return null;
  return cleaned;
}
