import { motion } from "framer-motion";
import { Bot, Heart } from "lucide-react";

import { FOOTER_LINKS, SOCIAL_LINKS } from "../constants/navigation";
import { GitHubIcon, LinkedInIcon } from "../components/ui/SocialIcons";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-bg">
      <div className="container-main py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12"
        >
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="icon-box border border-primary/25 bg-primary/10">
                <Bot size={20} className="shrink-0 text-accent" />
              </div>
              <span className="text-xl font-bold leading-none">
                LogicBot
                <span className="text-accent"> AI</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400 sm:text-[15px]">
              Rule-Based AI Chatbot developed as an AI Internship Project using
              React, Tailwind CSS, and JavaScript — without relying on AI APIs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="w-fit text-sm leading-none text-gray-400 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-accent"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-center text-sm leading-none text-gray-500 sm:text-left">
            © 2026 LogicBot AI. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm leading-none text-gray-500">
            Made with
            <Heart size={15} className="shrink-0 fill-red-500 text-red-500" />
            using React
          </p>
        </div>
      </div>
    </footer>
  );
}
