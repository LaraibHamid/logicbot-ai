import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const dotVariants = {
  animate: {
    y: [0, -5, 0],
    transition: { duration: 0.6, repeat: Infinity, ease: "easeInOut" },
  },
};

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex w-full min-w-0 items-end gap-3"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/15">
        <Bot size={16} className="shrink-0 text-accent" />
      </div>

      <div className="rounded-2xl rounded-bl-md border border-white/10 bg-card px-5 py-4">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              variants={dotVariants}
              animate="animate"
              transition={{ delay: i * 0.15 }}
              className="h-2 w-2 shrink-0 rounded-full bg-gray-400"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
