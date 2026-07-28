"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ContactInfo } from "@/components/ui/ContactInfo";
import { MAILTO_HREF } from "@/lib/contact";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/profile";

const navLinks = [
  { href: "#products", label: "Услуги" },
  { href: "#case", label: "Кейсы" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.06] bg-navy/90 shadow-card backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="section-container flex h-16 items-center justify-between sm:h-[4.5rem]">
        <a
          href="#"
          className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <div className="flex h-9 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent-subtle px-2 transition-colors duration-250 group-hover:border-accent/40">
            <span className="font-mono text-[10px] font-medium tracking-wide text-accent-light">
              {BRAND_NAME}
            </span>
          </div>
          <div className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-semibold tracking-wide text-white/90">
              {BRAND_NAME}
            </span>
            <span className="block truncate text-xs leading-relaxed text-white/45">
              {BRAND_TAGLINE}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <ContactInfo className="items-end" />
          <Button href={MAILTO_HREF} className="!px-6 !py-3 !text-xs">
            Записаться
          </Button>
        </nav>

        <button
          type="button"
          className="flex flex-col gap-1.5 rounded-md p-2 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
          aria-expanded={menuOpen}
        >
          <span
            className={`block h-px w-6 bg-white/80 transition-transform duration-250 ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white/80 transition-opacity duration-250 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-white/80 transition-transform duration-250 ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="border-b border-white/[0.06] bg-navy/95 backdrop-blur-md md:hidden"
        >
          <div className="section-container flex flex-col gap-5 py-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="nav-link py-1"
              >
                {link.label}
              </a>
            ))}
            <ContactInfo />
            <Button href={MAILTO_HREF} className="mt-1 w-full">
              Записаться
            </Button>
          </div>
        </motion.nav>
      )}
    </header>
  );
}
