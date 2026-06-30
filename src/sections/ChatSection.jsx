import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, SendHorizontal } from "lucide-react";

import ChatMessage from "../components/chat/ChatMessage";
import TypingIndicator from "../components/chat/TypingIndicator";
import SectionHeader from "../components/ui/SectionHeader";
import { getBotResponse } from "../utils/chatbot";

const INITIAL_MESSAGE = {
  sender: "bot",
  text: "👋 Hello! I'm LogicBot AI. Ask me about AI, React, JavaScript, or Python.",
};

const SUGGESTIONS = [
  "Hello",
  "What is AI?",
  "How are you?",
  "Help",
  "Python",
  "React",
  "Bye",
];

const CHAT_INNER = "px-5 sm:px-6";

function getTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ChatSection() {
  const [messages, setMessages] = useState([
    { ...INITIAL_MESSAGE, time: getTime() },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, typing]);

  const sendMessage = useCallback(
    (text = input) => {
      const trimmed = text.trim();
      if (!trimmed || disabled) return;

      const userMessage = {
        sender: "user",
        text: trimmed,
        time: getTime(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setInput("");

      const normalized = trimmed.toLowerCase();

      if (normalized === "clear") {
        setTimeout(() => setMessages([]), 300);
        return;
      }

      if (normalized === "exit") {
        setTyping(true);
        setTimeout(() => {
          setTyping(false);
          setMessages((prev) => [
            ...prev,
            {
              sender: "bot",
              text: "Session ended. Refresh the page to chat again.",
              time: getTime(),
            },
          ]);
          setDisabled(true);
        }, 900);
        return;
      }

      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: getBotResponse(trimmed),
            time: getTime(),
          },
        ]);
      }, 800);
    },
    [input, disabled]
  );

  return (
    <section id="chatbot" className="section-padding">
      <div className="container-main">
        <SectionHeader
          align="center"
          eyebrow="Chatbot Demo"
          title="Experience the"
          highlight="Chat Interface"
          description="Try chatting with LogicBot AI. It uses predefined rule-based responses without any AI API."
          className="max-w-2xl"
        />

        <div className="section-content-gap mx-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-card/80 shadow-2xl shadow-black/30 backdrop-blur-sm">
          {/* Header */}
          <div
            className={`flex items-center gap-4 border-b border-white/10 py-4 sm:py-5 ${CHAT_INNER}`}
          >
            <div className="relative shrink-0">
              <div className="icon-box border border-primary/25 bg-primary/15">
                <Bot size={20} className="text-accent" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-card bg-emerald-400" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-semibold leading-tight sm:text-lg">
                LogicBot AI
              </h3>
              <p className="mt-1 flex items-center gap-2 text-sm leading-none text-emerald-400">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                Online
              </p>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className={`chat-scroll flex h-[min(55vh,480px)] min-h-[320px] flex-col gap-5 overflow-y-auto py-5 sm:py-6 ${CHAT_INNER}`}
          >
            <AnimatePresence mode="popLayout">
              {messages.map((msg, index) => (
                <ChatMessage
                  key={`${msg.time}-${index}`}
                  message={msg}
                  index={index}
                />
              ))}
            </AnimatePresence>

            {typing && <TypingIndicator />}
          </div>

          {/* Suggestions */}
          <div
            className={`flex flex-wrap gap-2 border-t border-white/10 py-4 sm:gap-2.5 ${CHAT_INNER}`}
          >
            {SUGGESTIONS.map((item) => (
              <button
                key={item}
                type="button"
                disabled={disabled}
                onClick={() => sendMessage(item)}
                className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium leading-none text-gray-300 transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-accent disabled:opacity-40 sm:px-4 sm:text-sm"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className={`border-t border-white/10 py-4 sm:py-5 ${CHAT_INNER}`}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-3"
            >
              <input
                value={input}
                disabled={disabled}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  disabled ? "Session ended" : "Message LogicBot AI..."
                }
                className="h-12 min-w-0 flex-1 rounded-2xl border border-white/10 bg-bg/60 px-4 text-sm leading-normal text-white outline-none transition-colors placeholder:text-gray-500 focus:border-primary/50 focus:ring-2 focus:ring-primary/20 disabled:opacity-50 sm:h-12 sm:px-5 sm:text-[15px]"
              />

              <button
                type="submit"
                disabled={disabled || !input.trim()}
                aria-label="Send message"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 disabled:opacity-40"
              >
                <SendHorizontal size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
