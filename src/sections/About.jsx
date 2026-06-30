import { motion } from "framer-motion";
import { BrainCircuit, BotMessageSquare, Check, Zap } from "lucide-react";

import SectionHeader from "../components/ui/SectionHeader";

const ruleBasedPoints = [
  "Uses predefined rules",
  "Predictable responses",
  "Fast execution",
  "No machine learning required",
  "Perfect for simple assistants",
];

const generativePoints = [
  "Learns from large datasets",
  "Generates new responses",
  "Uses AI models",
  "More flexible",
  "Requires significantly more resources",
];

function ComparisonCard({ icon: Icon, title, points, variant, delay }) {
  const isRule = variant === "rule";

  return (
    <motion.div
      initial={{ opacity: 0, x: isRule ? -32 : 32 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className={`flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border p-7 lg:p-8 ${
        isRule
          ? "border-primary/25 bg-card/80"
          : "border-white/10 bg-card/80"
      }`}
    >
      <div className="mb-6 flex min-h-[3rem] items-center gap-4">
        <div
          className={`icon-box ${
            isRule
              ? "border border-primary/20 bg-primary/15"
              : "border border-white/10 bg-white/5"
          }`}
        >
          <Icon
            size={22}
            className={`shrink-0 ${isRule ? "text-accent" : "text-gray-400"}`}
          />
        </div>
        <h3 className="min-w-0 flex-1 break-words text-xl font-bold leading-snug lg:text-2xl">
          {title}
        </h3>
      </div>

      <ul className="flex flex-1 flex-col justify-start space-y-3.5">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-sm leading-7 text-gray-300 sm:text-[15px]"
          >
            <span className="mt-0.5 flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center">
              {isRule ? (
                <Check size={18} className="text-accent" />
              ) : (
                <Zap size={18} className="text-gray-500" />
              )}
            </span>
            <span className="min-w-0 flex-1 break-words">{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-main">
        <SectionHeader
          align="center"
          eyebrow="About"
          title="Understanding"
          highlight="Rule-Based AI"
          description="Rule-Based AI follows predefined rules to generate responses. Unlike Generative AI, it doesn't learn or create new content — it matches user input with predefined logic."
          className="max-w-3xl"
        />

        <div className="section-content-gap grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <ComparisonCard
            icon={BrainCircuit}
            title="Rule-Based AI"
            points={ruleBasedPoints}
            variant="rule"
            delay={0}
          />
          <ComparisonCard
            icon={BotMessageSquare}
            title="Generative AI"
            points={generativePoints}
            variant="generative"
            delay={0.1}
          />
        </div>
      </div>
    </section>
  );
}
