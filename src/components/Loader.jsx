import { motion } from "framer-motion";
import { Bot } from "lucide-react";

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-bg"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="rounded-full border border-primary/40 p-5 glow-blue"
      >
        <Bot size={48} className="text-accent" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        LogicBot
        <span className="text-accent"> AI</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-3 text-sm text-gray-400"
      >
        Loading experience...
      </motion.p>
    </motion.div>
  );
}
