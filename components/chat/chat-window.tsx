"use client";

import * as React from "react";
import { Mic, Paperclip, SendHorizontal, Scale } from "lucide-react";
import { MessageBubble } from "@/components/chat/message-bubble";
import { SuggestedPrompts } from "@/components/chat/suggested-prompts";
import { VoiceWidget } from "@/components/chat/voice-widget";
import { LanguageSelector } from "@/components/language-selector";
import { useLanguage } from "@/components/language-provider";
import { streamGemma } from "@/lib/gemma";
import type { ChatMessage } from "@/types";

let idCounter = 0;
const nextId = () => `m-${Date.now()}-${idCounter++}`;

export function ChatWindow() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [isStreaming, setIsStreaming] = React.useState(false);
  const [voiceState, setVoiceState] = React.useState<"closed" | "idle" | "listening" | "speaking">("closed");
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: nextId(),
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    const assistantId = nextId();
    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: "assistant", content: "", timestamp: new Date().toISOString(), streaming: true },
    ]);
    setInput("");
    setIsStreaming(true);

    let acc = "";
    try {
      for await (const chunk of streamGemma({ prompt: trimmed, language })) {
        acc += chunk;
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: acc } : m))
        );
      }
    } finally {
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, streaming: false } : m))
      );
      setIsStreaming(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    sendMessage(
      t(`"${file.name}" పత్రాన్ని అప్‌లోడ్ చేసారు — విశ్లేషిస్తున్నాను.`, `Uploaded "${file.name}" — analyzing it now.`)
    );
    e.target.value = "";
  }

  function startVoice() {
    setVoiceState("listening");
    setTimeout(() => setVoiceState("speaking"), 1800);
    setTimeout(() => setVoiceState("closed"), 3600);
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-ink/8 px-6 py-4 dark:border-parchment/10">
        <div className="flex items-center gap-2">
          <span className="seal-mark h-9 w-9 text-sm">
            <Scale className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink dark:text-parchment">NyayaMitra AI</p>
            <p className="text-xs text-banyan">{t("ఆన్‌లైన్", "Online")}</p>
          </div>
        </div>
        <LanguageSelector />
      </div>

      <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          <div className="mx-auto max-w-xl pt-6">
            <h2 className="text-center font-display text-2xl font-semibold text-ink dark:text-parchment">
              {t("నమస్కారం! ఈరోజు మీకు ఎలా సహాయపడగలను?", "Namaskaram! How can I help you today?")}
            </h2>
            <p className="mt-2 text-center text-sm text-ink-faint dark:text-parchment/55">
              {t(
                "మీ న్యాయపరమైన ప్రశ్నను టైప్ చేయండి లేదా క్రింది ఉదాహరణలలో ఒకదాన్ని ఎంచుకోండి.",
                "Type your legal question, or pick one of the examples below."
              )}
            </p>
            <div className="mt-8">
              <SuggestedPrompts onPick={sendMessage} />
            </div>
          </div>
        ) : (
          messages.map((m) => <MessageBubble key={m.id} message={m} />)
        )}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-ink/8 p-4 dark:border-parchment/10">
        <div className="flex items-end gap-2 rounded-3xl border border-ink/10 bg-white/70 p-2 pl-3 focus-within:border-marigold dark:border-parchment/15 dark:bg-night-card/70">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label={t("పత్రం అప్‌లోడ్ చేయండి", "Upload a document")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-ink/5 dark:text-parchment/50 dark:hover:bg-parchment/10"
          >
            <Paperclip className="h-[18px] w-[18px]" />
          </button>
          <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChosen} accept=".pdf,image/*" />

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            rows={1}
            placeholder={t("మీ న్యాయ ప్రశ్నను టైప్ చేయండి…", "Type your legal question…")}
            className="telugu max-h-32 flex-1 resize-none bg-transparent py-2.5 text-[15px] text-ink outline-none placeholder:text-ink-faint/60 dark:text-parchment dark:placeholder:text-parchment/35"
          />

          <button
            type="button"
            onClick={() => {
              setVoiceState("idle");
              startVoice();
            }}
            aria-label={t("వాయిస్ ద్వారా మాట్లాడండి", "Speak with voice")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marigold/15 text-marigold-dark transition-colors hover:bg-marigold/25"
          >
            <Mic className="h-[18px] w-[18px]" />
          </button>

          <button
            type="submit"
            disabled={!input.trim() || isStreaming}
            aria-label={t("పంపండి", "Send")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-parchment transition-transform hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-40 dark:bg-marigold dark:text-night"
          >
            <SendHorizontal className="h-[18px] w-[18px]" />
          </button>
        </div>
        <p className="mt-2 px-2 text-center text-[11px] text-ink-faint/70 dark:text-parchment/35">
          {t(
            "NyayaMitra న్యాయ సలహా ఇవ్వదు — సాధారణ మార్గదర్శకత్వం మాత్రమే.",
            "NyayaMitra does not give legal advice — general guidance only."
          )}
        </p>
      </form>

      {voiceState !== "closed" && (
        <VoiceWidget state={voiceState} onClose={() => setVoiceState("closed")} />
      )}
    </div>
  );
}
