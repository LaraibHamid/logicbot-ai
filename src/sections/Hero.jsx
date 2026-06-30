import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";

import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { GitHubIcon } from "../components/ui/SocialIcons";

const stats = [
  { value: "15+", label: "Commands" },
  { value: "100%", label: "Frontend" },
  { value: "0", label: "AI APIs" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="container-main relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Badge icon={Sparkles} className="mb-6">
              AI Internship Project
            </Badge>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4rem]">
              Rule-Based
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-cyan-300 bg-clip-text text-transparent">
                AI Chatbot
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">
              A modern conversational chatbot built using deterministic
              rule-based logic with React, JavaScript, and frontend
              technologies — without relying on AI APIs.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#chatbot">Try Chatbot</Button>
              <Button
                href="https://github.com/"
                variant="secondary"
                icon={GitHubIcon}
              >
                GitHub
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-8 sm:gap-12">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <p className="text-3xl font-bold text-accent sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="flex justify-center px-4 sm:px-6 lg:justify-end lg:px-0"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="relative mx-auto max-w-full"
            >
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-[80px]" />

              <div className="relative mx-auto flex h-60 w-60 items-center justify-center rounded-full border border-white/10 bg-card/60 backdrop-blur-xl sm:h-72 sm:w-72 lg:h-80 lg:w-80">
                <div className="absolute h-44 w-44 rounded-full border border-accent/15 sm:h-56 sm:w-56" />
                <div className="absolute h-32 w-32 rounded-full border border-primary/20 sm:h-44 sm:w-44" />

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-dashed border-primary/10 sm:inset-3"
                />

                <Bot size={72} className="relative shrink-0 text-accent" />
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
                className="absolute right-0 top-6 rounded-2xl border border-white/10 bg-card px-4 py-3 text-sm shadow-lg sm:right-2 sm:top-8"
              >
                <span className="font-semibold text-accent">Fast</span>
                <span className="text-gray-400"> responses</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-0 rounded-2xl border border-white/10 bg-card px-4 py-3 text-sm shadow-lg sm:bottom-12 sm:left-2"
              >
                <span className="font-semibold text-accent">Zero</span>
                <span className="text-gray-400"> API calls</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
