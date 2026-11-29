"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquareText,
  X,
  Send,
  Languages,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  PhoneCall,
  Minimize2,
  Maximize2,
  Bot,
  User,
} from "lucide-react";
import { AI_QUICK_CHIPS, TWWD_COMPANY_INFO } from "@/lib/twwd-data";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [language, setLanguage] = useState<"en" | "am">("en");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize greeting on first open or language switch
  useEffect(() => {
    if (messages.length === 0) {
      const greeting: ChatMessage = {
        id: "initial-greeting",
        role: "assistant",
        content:
          language === "en"
            ? `Welcome to TIKUR WUHA Technical AI. I am strictly grounded in verified company hydrogeological engineering data (Grade One Contractor, Cert. WWDC/1/260). How can I assist you with deep drilling up to 750m, our milestone 500m Birhan Goah well, ABEM SAS 1000 logging, 24/7 operations, or official project BOQs today?`
            : `እንኳን ወደ ጥቁር ውሃ የቴክኒክ AI ረዳት በደህና መጡ! ድርጅታችን በውሃና ኢነርጂ ሚኒስቴር ፈቃድ WWDC/1/260 የተመዘገበ የደረጃ 1 ተቋራጭ ነው። እስከ 750 ሜትር ጥልቀት ስለሚከናወን የውሃ ጉድጓድ ቁፋሮ፣ ስለ 500 ሜትሩ የብርሃን ጎህ ጉድጓድ፣ ስለ SAS 1000 ጂኦፊዚክስ እና የውሃ መሳብ ሙከራ ምን ማወቅ ይፈልጋሉ?`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages([greeting]);
    }
  }, [language, messages.length]);

  // Listen to both 'twwd:open-ai' and 'open-twwd-ai' custom events from Navbar, Hero, and buttons
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };
    window.addEventListener("twwd:open-ai", handleOpen);
    window.addEventListener("open-twwd-ai", handleOpen);
    return () => {
      window.removeEventListener("twwd:open-ai", handleOpen);
      window.removeEventListener("open-twwd-ai", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      role: "user",
      content: textToSend.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
          language,
        }),
      });

      if (!res.ok) {
        throw new Error("Chat request failed");
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: "b-" + Date.now(),
        role: "assistant",
        content:
          data.reply ||
          (language === "en"
            ? `I am connected to the TWWD database. For site-specific drilling pricing and formal BOQ, please call ${TWWD_COMPANY_INFO.primaryPhone} or email ${TWWD_COMPANY_INFO.email}.`
            : `ለሳይንሳዊ የቁፋሮ ዋጋ ዝርዝር እባክዎ ዋና ቢሮአችንን በስልክ ${TWWD_COMPANY_INFO.primaryPhone} ወይም በኢሜይል ${TWWD_COMPANY_INFO.email} ያነጋግሩ።`),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        id: "err-" + Date.now(),
        role: "assistant",
        content:
          language === "en"
            ? `Connection to TWWD engineering records is momentarily delayed. Please call our Addis Ababa office directly at ${TWWD_COMPANY_INFO.primaryPhone} / ${TWWD_COMPANY_INFO.secondaryPhone} or email ${TWWD_COMPANY_INFO.email}.`
            : `የመረጃ ግንኙነቱ ዘግይቷል። እባክዎ በቀጥታ በስልክ ${TWWD_COMPANY_INFO.primaryPhone} / ${TWWD_COMPANY_INFO.secondaryPhone} ወይም በኢሜይል ${TWWD_COMPANY_INFO.email} ያነጋግሩን።`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleChipClick = (chip: { en: string; am: string }) => {
    const text = language === "en" ? chip.en : chip.am;
    handleSendMessage(text);
  };

  const toggleLanguage = () => {
    const nextLang = language === "en" ? "am" : "en";
    setLanguage(nextLang);
    const switchNotice: ChatMessage = {
      id: "lang-" + Date.now(),
      role: "assistant",
      content:
        nextLang === "am"
          ? "ቋንቋ ወደ አማርኛ ተቀይሯል። ስለ 750ሜ የቁፋሮ አቅም፣ ስለ 500ሜ የብርሃን ጎህ ጉድጓድ፣ ፈቃድ፣ ማሽኖች ወይም ስራዎቻችን ማንኛውንም ጥያቄ ማቅረብ ይችላሉ።"
          : "Language switched to English. You can inquire about our 750m drilling capacity, 500m Birhan Goah project, Grade One accreditation, or technical leadership.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, switchNotice]);
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-[#0A1F38] text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-2xl border border-cyan-500/30 animate-in fade-in slide-in-from-right-4">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Ask TWWD AI (EN / አማርኛ)</span>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-br from-[#0E7490] to-[#0A1F38] text-white shadow-2xl shadow-cyan-950/60 border-2 border-cyan-400/50 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-cyan-500/30"
            aria-label="Open TWWD AI Technical Assistant"
          >
            <div className="relative">
              <MessageSquareText className="w-7 h-7 text-cyan-200 group-hover:rotate-6 transition-transform" />
              <Sparkles className="w-3.5 h-3.5 text-amber-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <span className="sr-only">Open TWWD AI</span>
          </button>
        </div>
      )}

      {/* Expandable Chat Drawer */}
      {isOpen && (
        <aside
          aria-label="TWWD Bilingual AI Technical Assistant"
          className={`fixed z-50 transition-all duration-300 shadow-2xl rounded-2xl border border-[#0E7490]/40 flex flex-col overflow-hidden bg-white ${
            isExpanded
              ? "bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[680px] h-[calc(100vh-3rem)] max-h-[820px]"
              : "bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[calc(100vh-2rem)]"
          }`}
        >
          {/* Drawer Header */}
          <div className="bg-[#0A1F38] px-4 py-3.5 text-white flex items-center justify-between border-b border-[#0E7490]/30 select-none">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0E7490] to-[#0A1F38] flex items-center justify-center border border-cyan-400/30 shadow-inner">
                <Bot className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm text-white font-heading">
                    TWWD Technical AI
                  </h3>
                  <span className="px-1.5 py-0.2 text-[10px] font-bold rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    Grade 1
                  </span>
                </div>
                <p className="text-[10px] text-cyan-200/80 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>WWDC/1/260 Grounded</span>
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1">
              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg bg-[#0E7490]/40 hover:bg-[#0E7490] text-cyan-200 border border-cyan-400/30 transition-colors"
                title="Toggle Language (English / አማርኛ)"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>{language === "en" ? "አማርኛ" : "English"}</span>
              </button>

              {/* Expand / Minimize */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="hidden sm:inline-flex p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Close */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Notice Banner */}
          <div className="bg-[#071526] px-3.5 py-1.5 text-[11px] text-slate-300 border-b border-slate-800 flex items-center justify-between">
            <span className="truncate">
              {language === "en"
                ? "Strictly verified TWWD data • No invented prices"
                : "ትክክለኛ የተረጋገጠ መረጃ • የደፈና ዋጋ አይሰጥም"}
            </span>
            <a
              href={`tel:${TWWD_COMPANY_INFO.primaryPhone.replace(/\s+/g, "")}`}
              className="text-amber-400 font-bold hover:underline flex items-center gap-1 flex-shrink-0 ml-2"
            >
              <PhoneCall className="w-3 h-3" />
              {TWWD_COMPANY_INFO.primaryPhone}
            </a>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F8FAFC]">
            {messages.map((msg) => {
              const isBot = msg.role === "assistant";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 text-xs sm:text-sm ${
                    isBot ? "justify-start" : "justify-end"
                  }`}
                >
                  {isBot && (
                    <div className="w-7 h-7 rounded-lg bg-[#0A1F38] text-cyan-300 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm border border-[#0E7490]/30">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-sm leading-relaxed whitespace-pre-line ${
                      isBot
                        ? "bg-white text-[#0A1F38] border border-[#E2E8F0] rounded-tl-sm font-sans"
                        : "bg-[#0E7490] text-white rounded-tr-sm font-medium"
                    }`}
                  >
                    <p>{msg.content}</p>
                    <div
                      className={`text-[9px] mt-1 flex items-center gap-1 ${
                        isBot ? "text-slate-400 justify-end" : "text-cyan-100 justify-end"
                      }`}
                    >
                      <span>{msg.time}</span>
                    </div>
                  </div>

                  {!isBot && (
                    <div className="w-7 h-7 rounded-lg bg-[#0E7490] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2.5 text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200 w-fit">
                <RefreshCw className="w-3.5 h-3.5 text-[#0E7490] animate-spin" />
                <span>
                  {language === "en"
                    ? "Searching verified TWWD hydrogeological records..."
                    : "የጥቁር ውሃ የተረጋገጡ መረጃዎችን በመፈለግ ላይ..."}
                </span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Chips */}
          <div className="px-3 py-2 bg-white border-t border-[#E2E8F0] overflow-x-auto">
            <div className="flex items-center gap-1.5 pb-0.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex-shrink-0 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#D97706]" />
                {language === "en" ? "Suggested:" : "ጥያቄዎች:"}
              </span>
              {AI_QUICK_CHIPS.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChipClick(chip)}
                  disabled={loading}
                  className="px-2.5 py-1 text-[11px] rounded-full bg-[#F8FAFC] hover:bg-cyan-50 text-[#0A1F38] hover:text-[#0E7490] border border-[#E2E8F0] hover:border-cyan-400 transition-colors whitespace-nowrap font-medium active:scale-95 flex-shrink-0"
                >
                  {language === "en" ? chip.en : chip.am}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-white border-t border-[#E2E8F0] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === "en"
                  ? "Ask about 750m depth, Birhan Goah 500m, Grade 1, leadership..."
                  : "ስለ 750ሜ ቁፋሮ፣ 500ሜ የብርሃን ጎህ፣ ደረጃ 1 ፈቃድ፣ አመራሮች..."
              }
              disabled={loading}
              className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#CBD5E1] focus:border-[#0E7490] focus:ring-2 focus:ring-cyan-500/20 text-[#0A1F38] placeholder-slate-400 outline-none transition-all"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="px-4 py-2.5 rounded-xl bg-[#0E7490] hover:bg-[#0891B2] disabled:opacity-40 text-white font-bold transition-all shadow-md shadow-cyan-950/20 flex items-center justify-center flex-shrink-0 active:scale-95"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
