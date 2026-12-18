"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { hplData } from "@/data/hplData";
import { ActionPillButton } from "./ActionPillButton";
import { ThemeToggle } from "./ThemeToggle";

export function HplCrest({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-full border border-[#C9A24A]/60 bg-[#0B0B0D] shadow-md ${className}`}
    >
      <img
        src="/images/hpl-logo.webp"
        alt="Hostel Premier League (HPL) VIT Bhopal crest logo"
        width={44}
        height={44}
        decoding="async"
        className="h-full w-full scale-[1.04] object-cover"
      />
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0B0B0D]/80 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left circular brand crest */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 450, damping: 25 }}
          aria-label="HPL VIT Bhopal Home"
          className="flex items-center gap-2.5"
        >
          <HplCrest className="h-11 w-11" />
        </motion.a>

        {/* Center pill nav (desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-0.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur-md shadow-lg"
        >
          {hplData.navLinks.map((link) => {
            const isActive = activeNav === link.href;
            return (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setActiveNav(link.href)}
                whileTap={{ scale: 0.94 }}
                className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  isActive
                    ? "text-[#0B0B0D] font-semibold"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navPillIndicator"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                  />
                )}
                {link.label}
              </motion.a>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          <motion.a
            href="#registration"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-white/15"
          >
            Register
          </motion.a>
          <ActionPillButton
            label="Live Scores"
            href="https://hpl-match-center-jc6z.onrender.com/"
            variant="white"
          />
        </div>

        {/* Mobile / tablet quick theme toggle + menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle className="h-10 w-10 md:hidden" />
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 rounded-[24px] border border-white/15 bg-[#121318]/95 p-5 backdrop-blur-xl xl:hidden shadow-2xl"
          >
            <nav className="grid grid-cols-2 gap-2">
              {hplData.navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setActiveNav(link.href);
                    setMobileOpen(false);
                  }}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4 md:hidden">
              <a
                href="#registration"
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-xs font-medium text-white"
              >
                Register
              </a>
              <ActionPillButton
                label="Live Scores"
                href="https://hpl-match-center-jc6z.onrender.com/"
                variant="white"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
