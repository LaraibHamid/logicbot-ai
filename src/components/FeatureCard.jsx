import { motion } from "framer-motion";

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-card/80 p-7 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:bg-card glow-blue-hover"
    >
      <div className="icon-box mb-5 border border-primary/20 bg-gradient-to-br from-primary/20 to-accent/10">
        <Icon size={22} className="shrink-0 text-accent" />
      </div>

      <h3 className="mb-3 break-words text-xl font-bold leading-snug text-white transition-colors group-hover:text-accent">
        {title}
      </h3>

      <p className="min-w-0 flex-1 break-words text-sm leading-7 text-gray-400">
        {description}
      </p>
    </motion.div>
  );
}
