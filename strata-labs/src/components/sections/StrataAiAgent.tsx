"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  MessageCircle,
  ArrowRight,
  RotateCcw,
  FileText,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/config";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getGroundedReply } from "@/lib/i18n/ai-replies";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  recommendedFormat?: string;
  demoLink?: { label: string; href: string };
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: `Halo! Saya **Strata AI Consultant**. Sebelum lanjut chat langsung ke Mas ${SITE_CONFIG.FOUNDER_NAME}, silakan tanya apa saja di sini, mulai dari rekomendasi sistem sesuai jenis usaha, perbandingan dengan Majoo/Moka, estimasi budget, hingga skema beli putus.`,
};

function renderFormattedText(text: string) {
  return text.split("\n").map((line, lineIdx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={lineIdx} className="h-1.5" />;
    const parts = line.split(/(\*\*.*?\*\*|\*[^*\n]+\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? "mt-1.5" : undefined}>
        {parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong key={pIdx} className="font-semibold text-[#141416]">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
            return (
              <em key={pIdx} className="italic text-[#3F3F46]">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <span key={pIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

export function StrataAiFaqBanner() {
  const { c } = useLanguage();
  const handleOpen = () => {
    window.dispatchEvent(new CustomEvent("strata-open-ai-agent"));
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      className="group mt-5 flex w-full items-center justify-between gap-3 rounded-xl border border-[#DCE0F7] bg-[#F7F8FF] px-4 py-3 text-left transition-colors hover:border-indigo-400 hover:bg-white cursor-pointer"
    >
      <span className="flex items-center gap-2.5 text-xs font-semibold text-[#18181B]">
        <Sparkles className="h-4 w-4 shrink-0 text-indigo-600" />
        <span>{c.ai.bannerTitle}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-indigo-700 group-hover:translate-x-0.5 transition-transform">
        AI 24/7
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export function StrataAiAgentWidget() {
  const { locale, t, c } = useLanguage();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLiveGemini, setIsLiveGemini] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { ...INITIAL_MESSAGE, text: c.ai.welcome },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "welcome"
        ? [{ ...prev[0], text: c.ai.welcome }]
        : prev
    );
  }, [c.ai.welcome]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("strata-open-ai-agent", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("strata-open-ai-agent", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: clean,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsTyping(true);

    const localFallback = getGroundedReply(clean, locale);

    try {
      const res = await fetch("/api/ai/consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: nextHistory.slice(-8).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          reply?: string;
          fallback?: boolean;
          provider?: string;
        };
        if (data.reply && !data.fallback) {
          setIsLiveGemini(true);
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: "assistant",
              text: data.reply as string,
              recommendedFormat: localFallback.recommendedFormat,
              demoLink: localFallback.demoLink,
            },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Seamless fallback to grounded local engine
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          ...localFallback,
        },
      ]);
      setIsTyping(false);
    }, 280);
  };

  const buildHandoffWhatsAppUrl = () => {
    const cleanNumber = SITE_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, "");
    const userQuestions = messages
      .filter((m) => m.role === "user")
      .map((m) => `• ${m.text}`)
      .join("\n");

    const body = userQuestions
      ? `Halo Mas ${SITE_CONFIG.FOUNDER_NAME} (*${SITE_CONFIG.STUDIO_NAME}*), saya baru saja konsultasi singkat dengan Strata AI Consultant.\n\n*Topik yang saya tanyakan:*\n${userQuestions}\n\nBoleh lanjut diskusi langsung untuk bisnis saya?`
      : `Halo Mas ${SITE_CONFIG.FOUNDER_NAME} (*${SITE_CONFIG.STUDIO_NAME}*), saya ingin berkonsultasi langsung mengenai pembuatan sistem bisnis custom beli putus.`;

    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(body)}`;
  };

  const handleCopyChatToBrief = () => {
    const userQuestions = messages
      .filter((m) => m.role === "user")
      .map((m) => `- ${m.text}`)
      .join("\n");
    const lastRecommended = [...messages]
      .reverse()
      .find((m) => Boolean(m.recommendedFormat))?.recommendedFormat;

    const notes = userQuestions
      ? `Ringkasan pertanyaan dari Strata AI Consultant:\n${userQuestions}`
      : "Saya ingin konsultasi sistem bisnis custom beli putus dari Strata Labs.";

    const payload = {
      notes,
      recommendedFormat: lastRecommended,
      badge: c.ai.chatAttachedBadge,
    };

    const briefEl = document.getElementById("brief");
    if (briefEl) {
      window.dispatchEvent(
        new CustomEvent("strata-prefill-chat", { detail: payload })
      );
      setOpen(false);
      briefEl.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    try {
      sessionStorage.setItem("strata-chat-brief", JSON.stringify(payload));
    } catch {
      // ignore storage quota
    }
    setOpen(false);
    window.location.href = "/site#brief";
  };

  return (
    <>
      {/* Floating AI Consultant Launcher: Compact 52x52 circle on BOTH Desktop & Mobile (Zero Overlap!) */}
      <div className="fixed right-5 bottom-5 z-50">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? c.ai.closeBtn : t.sections.aiLauncher}
          title={open ? c.ai.closeBtn : t.sections.aiLauncher}
          className={cn(
            "group relative inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border transition-all hover:scale-[1.04] active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2",
            open
              ? "border-[#E2E4EC] bg-white text-[#18181B] shadow-[0_10px_28px_rgba(24,24,27,0.12)]"
              : "border-indigo-500/40 bg-indigo-600 text-white shadow-[0_10px_28px_rgba(79,70,229,0.28)] hover:bg-indigo-700"
          )}
        >
          {open ? (
            <X className="h-5 w-5" />
          ) : (
            <>
              <span className="absolute top-0 right-0 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
              </span>
              <Sparkles className="h-5 w-5 text-white" />
              {/* Subtle Desktop Hover Tooltip — Zero Permanent Width Blocking Footer/Buttons */}
              <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-xl border border-[#E4E6F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B] opacity-0 shadow-md transition-opacity group-hover:opacity-100 sm:block">
                {t.sections.aiLauncher}
              </span>
            </>
          )}
        </button>
      </div>

      {/* Interactive AI Consultant Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-3 bottom-20 z-50 flex h-[min(560px,calc(100dvh-110px))] w-[min(400px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-[#E2E4EC] bg-white shadow-[0_24px_64px_rgba(24,24,27,0.16)] sm:right-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EFEFF4] bg-[#FAFAFC] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Sparkles className="h-4 w-4 text-white" />
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-[#18181B]">
                      Strata AI Consultant
                    </p>
                    {isLiveGemini && (
                      <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9.5px] font-bold text-emerald-700">
                        Gemini Live
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-emerald-700">
                    {c.ai.statusOnline}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setMessages([{ ...INITIAL_MESSAGE, text: c.ai.welcome }])
                  }
                  title="Mulai ulang percakapan"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#64646E] hover:bg-[#EFEFF4] hover:text-[#141416] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#64646E] hover:bg-[#EFEFF4] hover:text-[#141416] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto bg-[#F9F9FB] p-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col gap-1.5",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                      msg.role === "user"
                        ? "bg-indigo-600 text-white"
                        : "border border-[#E8E8EC] bg-white text-[#484852] shadow-2xs"
                    )}
                  >
                    {msg.role === "assistant"
                      ? renderFormattedText(msg.text)
                      : msg.text}
                  </div>

                  {msg.role === "assistant" && msg.demoLink && (
                    <a
                      href={msg.demoLink.href}
                      onClick={() => {
                        if (msg.recommendedFormat) {
                          window.dispatchEvent(
                            new CustomEvent("strata-select-format", {
                              detail: { format: msg.recommendedFormat },
                            })
                          );
                        }
                        setOpen(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DCE0F7] bg-white px-3 py-1 text-[11px] font-semibold text-indigo-700 hover:border-indigo-500"
                    >
                      {msg.demoLink.label}
                      <ArrowRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E8E8EC] bg-white px-3.5 py-2.5 text-xs text-[#64646E]">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#64646E]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#64646E] [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#64646E] [animation-delay:240ms]" />
                </div>
              )}

              {/* Quick Question Chips */}
              {messages.length <= 2 && !isTyping && (
                <div className="pt-1">
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64646E]">
                    {c.ai.quickHeading}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.ai.quickQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="rounded-full border border-[#E4E4EC] bg-white px-3 py-1.5 text-left text-[11px] font-medium text-[#141416] transition-colors hover:border-[#141416] cursor-pointer"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Smart Chat-to-Brief & WhatsApp Handoff Strip + Input */}
            <div className="border-t border-[#EFEFF4] bg-white p-3">
              <div className="mb-2.5 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyChatToBrief}
                  className="flex w-full items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/75 px-3 py-2 text-[11px] font-semibold text-indigo-900 transition-colors hover:bg-indigo-100/80 cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-indigo-700" />
                    {c.ai.copyToBrief}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-indigo-700" />
                </button>

                <a
                  href={buildHandoffWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/75 px-3 py-2 text-[11px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/80"
                >
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
                    {c.ai.waHandoff}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-700" />
                </a>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={c.ai.inputPlaceholder}
                  className="flex-1 rounded-xl border border-[#E5E6EC] bg-[#FAFAFC] px-3.5 py-2 text-xs text-[#18181B] outline-none placeholder:text-[#9A9AA6] focus:border-indigo-500 focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Kirim pesan"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-colors hover:bg-indigo-700 disabled:bg-[#C8C8D2] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
