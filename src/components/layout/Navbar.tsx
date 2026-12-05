"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Stones", href: "#collections" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const whatsapp = "https://wa.me/918079069156";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/15">
      <nav className="mx-auto flex h-[68px] w-full max-w-7xl items-center justify-between gap-3 px-3 lg:h-[76px] lg:px-6">
        <Link href="#home" className="flex min-w-0 items-center gap-2.5 lg:gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-secondary text-secondary lg:h-10 lg:w-10">
            <span className="font-display text-2xl lg:text-[1.6rem]">S</span>
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-semibold tracking-wide text-white sm:text-lg lg:text-xl">
              SHREE SANWARIYA
            </span>
            <span className="block text-[8px] tracking-[2px] text-white/65 lg:text-[9px]">
              MARBLE &amp; GRANITE
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[11px] text-white/80 transition hover:text-secondary lg:text-[13px]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 bg-secondary px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-white hover:text-primary lg:flex lg:gap-2.5 lg:px-5 lg:py-3 lg:text-[11px]"
        >
          <MessageCircle size={14} className="lg:h-4 lg:w-4" />
          WHATSAPP
          <ArrowUpRight size={13} className="lg:h-4 lg:w-4" />
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/30 text-white lg:hidden"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-primary lg:hidden"
          >
            <div className="flex flex-col px-3 py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="border-b border-white/10 py-3 text-xs text-white/80"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-2 bg-secondary py-3 text-xs font-semibold text-white"
              >
                <MessageCircle size={15} /> Contact on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}