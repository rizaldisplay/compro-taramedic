import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { useLocale } from "@/lib/i18n";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

type AiConfig = {
  enabled: boolean;
  assistantName: string;
  welcomeMessage: string;
  model: string;
};

export function AiChatWidget() {
  const locale = useLocale();
  const en = locale === "en";
  const [config, setConfig] = useState<AiConfig | null>(null);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/website/ai/config", { headers: { Accept: "application/json" } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: AiConfig | null) => {
        if (!active || !data) return;
        setConfig(data);
        setMessages([
          {
            id: "welcome",
            role: "assistant",
            content: data.welcomeMessage,
          },
        ]);
      })
      .catch(() => {
        // Keep widget hidden if config fails
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  if (!config?.enabled) {
    return null;
  }

  const resetChat = () => {
    setError(null);
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: config.welcomeMessage,
      },
    ]);
  };

  const sendMessage = async (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const csrf = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;
      const historyPayload = nextMessages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/website/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(csrf ? { "X-CSRF-TOKEN": csrf } : {}),
        },
        body: JSON.stringify({ messages: historyPayload }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.reply) {
        throw new Error(data?.message || (en ? "Unable to get a response right now." : "Gagal mendapatkan respons AI."));
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          sources: Array.isArray(data.sources) ? data.sources : undefined,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : en ? "Connection error." : "Terjadi kesalahan koneksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-6 sm:right-6">
      {open && (
        <section
          aria-label={config.assistantName}
          className="mb-3 flex h-[min(76vh,540px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#DCEAF1] bg-white shadow-[0_24px_60px_-20px_rgba(16,45,73,0.35)] sm:w-[390px]"
          data-testid="ai-chat-panel"
        >
          <header className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0759A6] via-[#078FB4] to-[#01A5D0] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15">
                <Bot className="h-5 w-5 text-white" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold leading-tight">{config.assistantName}</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7EF4B5]" />
                  {en ? "Online • TARAMEDIC AI" : "Online • AI TARAMEDIC"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title={en ? "Reset conversation" : "Mulai ulang percakapan"}
                className="rounded-lg p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={en ? "Close AI chat" : "Tutup chat AI"}
                className="rounded-lg p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F8FCFE] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-sm bg-[#01A5D0] text-white"
                      : "rounded-bl-sm border border-[#DCEAF1] bg-white text-[#102D49] shadow-xs"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.sources && msg.sources.length > 0 && (
                  <p className="mt-1 max-w-[85%] text-[10.5px] text-[#526A83]">
                    {en ? "Source:" : "Sumber:"} {msg.sources.join(", ")}
                  </p>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-[#DCEAF1] bg-white px-3.5 py-2.5 text-[12.5px] text-[#526A83]">
                  {en ? "Thinking..." : "Sedang mengetik..."}
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-[#F4C7CD] bg-[#FDF3F4] px-3 py-2 text-[12px] text-[#9B2335]">
                {error}
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-[#DCEAF1] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={en ? "Ask about TARAMEDIC..." : "Tanyakan seputar TARAMEDIC..."}
              disabled={loading}
              className="flex-1 rounded-xl border border-[#DCEAF1] bg-[#F5FAFC] px-3.5 py-2.5 text-[13px] text-[#102D49] placeholder:text-[#7F94A8] outline-none transition focus:border-[#01A5D0] focus:bg-white"
              data-testid="input-ai-chat"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={en ? "Send message" : "Kirim pesan"}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#01A5D0] text-white transition hover:bg-[#078FB4] disabled:cursor-not-allowed disabled:opacity-50"
              data-testid="button-ai-chat-send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? (en ? "Close AI chat" : "Tutup AI chat") : (en ? "Open AI chat" : "Buka AI chat")}
        className="inline-flex h-13 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0759A6] to-[#01A5D0] px-4 text-white shadow-[0_12px_28px_-10px_rgba(1,165,208,0.75)] transition hover:scale-[1.03] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01A5D0] focus-visible:ring-offset-2 sm:px-5"
        data-testid="button-ai-chat-toggle"
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        <span className="text-[13px] font-semibold">
          {open ? (en ? "Close" : "Tutup") : (en ? "Ask AI" : "Tanya AI")}
        </span>
      </button>
    </div>
  );
}
