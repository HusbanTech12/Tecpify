"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, X } from "lucide-react";
import {
  CHAT_MAX_CONTENT,
  chatSuggestions,
  chatWelcome,
  type ChatMessage,
} from "@/lib/chat";
import { siteConfig } from "@/lib/content";

type UiMessage = ChatMessage & { id: string };

function nextId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ChatWidget() {
  const titleId = "tecpify-chat-title";
  const panelId = "tecpify-chat-panel";
  const inputId = "tecpify-chat-input";
  const panelRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<UiMessage[]>([
    { id: "welcome", role: "assistant", content: chatWelcome },
  ]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.scrollTo({ top: 0 });
    inputRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [messages, pending, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || pending) return;
    if (content.length > CHAT_MAX_CONTENT) {
      setError("Please keep your message a little shorter.");
      return;
    }

    const userMessage: UiMessage = { id: nextId(), role: "user", content };
    const history = [...messages.filter((item) => item.id !== "welcome"), userMessage].map(
      ({ role, content: value }) => ({ role, content: value }),
    );

    setDraft("");
    setError(null);
    setPending(true);
    setMessages((current) => [...current, userMessage, { id: nextId(), role: "assistant", content: "" }]);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error || "The assistant could not reply just now.");
      }

      if (!response.body) {
        throw new Error("The assistant could not reply just now.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });
        const snapshot = assistantText;
        setMessages((current) => {
          const next = [...current];
          const last = next[next.length - 1];
          if (last?.role === "assistant") {
            next[next.length - 1] = { ...last, content: snapshot };
          }
          return next;
        });
      }

      if (!assistantText.trim()) {
        throw new Error("The assistant could not reply just now.");
      }
    } catch (caught) {
      if (controller.signal.aborted) return;
      const message =
        caught instanceof Error
          ? caught.message
          : "The assistant could not reply just now. Please use the contact page.";
      setError(message);
      setMessages((current) => {
        const next = [...current];
        const last = next[next.length - 1];
        if (last?.role === "assistant" && !last.content.trim()) next.pop();
        return next;
      });
    } finally {
      if (abortRef.current === controller) {
        setPending(false);
        abortRef.current = null;
      }
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  function onInputKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(draft);
    }
  }

  return (
    <div className="chat-widget">
      {open ? (
        <section
          ref={panelRef}
          className="chat-panel"
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
        >
          <header className="chat-head">
            <div>
              <p className="chat-kicker">Tecpify</p>
              <h2 id={titleId}>Ask the assistant</h2>
            </div>
            <button
              className="chat-icon-btn"
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>
          </header>

          <div className="chat-log" ref={listRef} aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-bubble chat-bubble-${message.role}`}
              >
                {message.content || (pending ? "…" : "")}
              </div>
            ))}
          </div>

          {messages.length === 1 ? (
            <div className="chat-suggestions">
              {chatSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => void sendMessage(suggestion)}
                  disabled={pending}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          ) : null}

          {error ? (
            <p className="chat-error" role="alert">
              {error}{" "}
              <Link href="/contact">Contact Tecpify</Link>
            </p>
          ) : null}

          <form className="chat-form" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor={inputId}>
              Message Tecpify
            </label>
            <textarea
              id={inputId}
              ref={inputRef}
              rows={1}
              maxLength={CHAT_MAX_CONTENT}
              placeholder="Ask about services, timelines, or starting a project"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onInputKey}
              disabled={pending}
            />
            <button
              className="chat-send"
              type="submit"
              disabled={pending || !draft.trim()}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>

          <p className="chat-note">
            AI assistant for general questions. Confirm project details with the team at{" "}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </section>
      ) : null}

      <button
        className="chat-launcher"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close chat" : "Open chat"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        <span>{open ? "Close" : "Chat"}</span>
      </button>
    </div>
  );
}
