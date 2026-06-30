import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";

export default function ChatMessage({ message, index }) {
  const isUser = message.sender === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      className={`flex w-full min-w-0 items-end gap-3 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
          isUser
            ? "border-primary/30 bg-primary text-white"
            : "border-primary/20 bg-primary/15"
        }`}
      >
        {isUser ? (
          <User size={16} className="shrink-0" />
        ) : (
          <Bot size={16} className="shrink-0 text-accent" />
        )}
      </div>

      <div
        className={`min-w-0 max-w-[calc(100%-3rem)] rounded-2xl px-4 py-3 sm:max-w-md sm:px-5 sm:py-4 ${
          isUser
            ? "rounded-br-md bg-primary text-white shadow-lg shadow-primary/20"
            : "rounded-bl-md border border-white/10 bg-card"
        }`}
      >
        <p className="break-words text-sm leading-7 whitespace-pre-wrap sm:text-[15px]">
          {message.text}
        </p>
        <span
          className={`mt-2 block text-[11px] leading-none ${
            isUser ? "text-blue-100/70" : "text-gray-500"
          }`}
        >
          {message.time}
        </span>
      </div>
    </motion.div>
  );
}
