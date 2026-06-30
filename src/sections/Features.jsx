import { motion } from "framer-motion";

import FeatureCard from "../components/FeatureCard";
import SectionHeader from "../components/ui/SectionHeader";
import { features } from "../data/features";

export default function Features() {
  return (
    <section id="features" className="section-padding">
      <div className="container-main">
        <SectionHeader
          eyebrow="Features"
          title="Built for Speed,"
          highlight="Simplicity & Logic"
          description="This chatbot demonstrates how intelligent conversational systems can be built using deterministic rules instead of machine learning."
        />

        <div className="section-content-gap grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="flex h-full min-h-0"
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
