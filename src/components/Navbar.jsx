import { AnimatePresence, motion } from "framer-motion";
import { Bot, Menu, X } from "lucide-react";
import { useMemo, useState } from "react";

import { NAV_LINKS } from "../constants/navigation";
import { useScrollSpy } from "../hooks/useScrollSpy";
import Button from "./ui/Button";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const { activeId, scrolled } = useScrollSpy(sectionIds);

  const closeMobile = () => setMobileOpen(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-bg/80 shadow-lg shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="container-main">
        <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center">
          {/* Logo */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-3 justify-self-start"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 transition-colors group-hover:border-primary/40 group-hover:bg-primary/15 sm:h-11 sm:w-11">
              <Bot size={22} className="shrink-0 text-accent" />
            </div>
            <span className="text-lg font-bold tracking-tight sm:text-xl lg:text-2xl">
              LogicBot
              <span className="text-accent"> AI</span>
            </span>
          </a>

          {/* Desktop Navigation — centered */}
          <nav className="hidden items-center justify-center gap-7 lg:flex xl:gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative whitespace-nowrap px-1 py-2 text-sm font-medium transition-colors duration-300 ${
                  activeId === link.id
                    ? "text-accent"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {activeId === link.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop CTA / Mobile menu */}
          <div className="flex items-center justify-end gap-3 justify-self-end">
            <div className="hidden items-center lg:flex">
              <Button
                href="#chatbot"
                variant="primary"
                className="!h-10 !px-5 !text-sm"
              >
                Try Chatbot
              </Button>
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-primary/30 hover:text-white lg:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <nav className="container-main flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={closeMobile}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                    activeId === link.id
                      ? "bg-primary/10 text-accent"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="mt-2 px-1">
                <Button
                  href="#chatbot"
                  variant="primary"
                  className="w-full"
                  onClick={closeMobile}
                >
                  Try Chatbot
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
