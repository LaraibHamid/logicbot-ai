import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className = "",
}) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`w-full max-w-3xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
      )}

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
        {title}
        {highlight && (
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {" "}
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">
          {description}
        </p>
      )}
    </motion.div>
  );
}
