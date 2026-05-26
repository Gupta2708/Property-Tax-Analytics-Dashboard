import { FormEvent, KeyboardEvent, useRef, useState } from "react";
import { Bot, CheckCircle2, Loader2, MessageCircle, Send, Sparkles, User, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { askGemini, hasGeminiKey } from "../lib/ai";
import type { PropertyRecord } from "../types/property";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

type ChatAssistantProps = {
  data: PropertyRecord[];
  variant?: "floating" | "embedded";
};

const suggestions = [
  "Highest collection city",
  "Rejected in Mumbai",
  "Delhi approval %",
  "Most pending city",
  "Pune vs Jaipur",
];

function useChatState(data: PropertyRecord[]) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Ask me about collections, approvals, rejections, pending records, and city comparisons in the UPYOG dataset.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const disabled = loading || !input.trim();

  const submitQuestion = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    setMessages((current) => [...current, { id: crypto.randomUUID(), role: "user", text: trimmed }]);
    setInput("");
    setLoading(true);

    const answer = await askGemini(trimmed, data);
    setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", text: answer }]);
    setLoading(false);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }));
  };

  return { messages, input, setInput, loading, scrollRef, disabled, submitQuestion };
}

function ModeBadge() {
  const geminiEnabled = hasGeminiKey();

  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${geminiEnabled ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>
      <CheckCircle2 className="h-3.5 w-3.5" />
      {geminiEnabled ? "Gemini enabled" : "Local analytics mode"}
    </span>
  );
}

function ChatWindow({ data, compact = false }: { data: PropertyRecord[]; compact?: boolean }) {
  const { messages, input, setInput, loading, scrollRef, disabled, submitQuestion } = useChatState(data);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!disabled) void submitQuestion(input);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!disabled) void submitQuestion(input);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div ref={scrollRef} className={`${compact ? "max-h-[42vh] sm:max-h-[46vh]" : "h-[24rem]"} min-h-0 space-y-4 overflow-y-auto bg-slate-50 p-4`}>
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.role === "assistant" && (
              <div className="mt-1 h-8 w-8 shrink-0 rounded-full bg-indigo-600 p-2 text-white">
                <Bot className="h-4 w-4" />
              </div>
            )}
            <div className={`max-w-[82%] rounded-xl px-4 py-3 text-sm leading-6 ${message.role === "user" ? "bg-slate-950 text-white" : "bg-white text-slate-700 shadow-sm"}`}>
              {message.text}
            </div>
            {message.role === "user" && (
              <div className="mt-1 h-8 w-8 shrink-0 rounded-full bg-emerald-600 p-2 text-white">
                <User className="h-4 w-4" />
              </div>
            )}
          </motion.div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Analyzing summary...
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 bg-white p-4">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => void submitQuestion(suggestion)}
              className="shrink-0 rounded-full border border-indigo-100 bg-white px-3 py-2 text-xs font-semibold text-indigo-700 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask about collections, approvals..."
            className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
          />
          <button
            type="submit"
            disabled={disabled}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function EmbeddedAssistant({ data }: { data: PropertyRecord[] }) {
  const capabilities = ["City collections", "Approval and rejection counts", "Pending properties", "Pune vs Jaipur comparison"];

  return (
    <section className="glass-card overflow-hidden rounded-xl">
      <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="border-b border-white/70 bg-slate-950 p-6 text-white lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-emerald-400/15 p-2 text-emerald-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-2xl font-black">AI Data Assistant</h2>
              <p className="mt-1 text-sm leading-6 text-slate-300">
                Ask plain-English questions about collections, approvals, rejections, pending properties, and city comparisons.
              </p>
            </div>
          </div>
          <div className="mt-5">
            <ModeBadge />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {capabilities.map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-slate-100">
                {item}
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-400">
            Gemini receives only a compact analytics summary. If no key is configured, the same questions use local deterministic analytics.
          </p>
        </div>
        <div className="min-w-0">
          <ChatWindow data={data} />
        </div>
      </div>
    </section>
  );
}

function FloatingAssistant({ data }: { data: PropertyRecord[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-3 bottom-24 z-40 flex max-h-[72vh] flex-col overflow-hidden rounded-xl border border-white/70 bg-white/95 shadow-2xl shadow-slate-900/20 backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:w-[26rem]"
          >
            <div className="flex items-center justify-between gap-3 bg-slate-950 px-4 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-400/15 p-2 text-emerald-200">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-black">AI Data Assistant</h2>
                  <p className="text-xs text-slate-300">Ask about the filtered UPYOG data.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ChatWindow data={data} compact />
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((current) => !current)}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 right-4 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-2xl shadow-indigo-700/30 ring-4 ring-white/80 transition hover:bg-indigo-700 sm:right-6"
        aria-label={open ? "Close AI data assistant" : "Open AI data assistant"}
      >
        {open ? <X className="h-7 w-7" /> : <MessageCircle className="h-7 w-7" />}
      </motion.button>
    </>
  );
}

export function ChatAssistant({ data, variant = "floating" }: ChatAssistantProps) {
  return variant === "embedded" ? <EmbeddedAssistant data={data} /> : <FloatingAssistant data={data} />;
}
