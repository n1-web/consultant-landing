"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ContactInfo } from "@/components/ui/ContactInfo";
import { MAILTO_HREF } from "@/lib/contact";
import { CONSULTANT_NAME, CONSULTANT_TITLE, getInitials } from "@/lib/profile";

const navLinks = [
  { href: "#products", label: "Услуги" },
  { href: "#case", label: "Кейсы" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = getInitials(CONSULTANT_NAME);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-navy/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="section-container flex h-16 items-center justify-between sm:h-20">
        <a href="#" className="group flex min-w-0 items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-amber/30 bg-amber/5">
            <span className="font-mono text-xs text-amber">{initials}</span>
          </div>
          <div className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-medium tracking-wide text-white/80">
              {CONSULTANT_NAME}
            </span>
            <span className="block truncate text-xs text-white/40">
              {CONSULTANT_TITLE}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/50 transition-colors hover:text-amber"
            >
              {link.label}
            </a>
          ))}
          <ContactInfo className="items-end" />
          <Button href={MAILTO_HREF} className="!px-5 !py-2.5 !text-xs">
            Записаться
          </Button>
        </nav>

        <button
          type="button"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <span
            className={`block h-px w-6 bg-white transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-white/10 bg-navy/95 backdrop-blur-xl md:hidden"
        >
          <div className="section-container flex flex-col gap-4 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-white/60 transition-colors hover:text-amber"
              >
                {link.label}
              </a>
            ))}
            <ContactInfo />
            <Button href={MAILTO_HREF} className="mt-2 w-full">
              Записаться
            </Button>
          </div>
        </motion.nav>
      )}
    </header>
  );
}
