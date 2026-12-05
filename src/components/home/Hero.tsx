"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-primary sm:min-h-screen"
    >
      <Image
        src="/images/hero/hero-marble.jpg"
        alt="Natural white marble stone"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Background Overlays */}
      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-28 sm:px-6 sm:pb-16 sm:pt-16 md:px-8 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
            <span className="h-px w-6 bg-secondary sm:w-8" />

            <span className="text-[9px] font-medium tracking-[1.5px] text-secondary sm:text-[10px] sm:tracking-[2px]">
              SHREE SANWARIYA MARBLE & GRANITE
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-[2rem] leading-[1.15] font-medium text-white sm:text-5xl sm:leading-[1.12] md:text-6xl">
            Find the Right Stone
            <br />
            <span className="font-normal italic text-[#D8C8AE]">
              For Your Home.
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-3.5 max-w-md text-[13px] leading-[1.65] text-white/80 sm:mt-4 sm:text-sm">
            See our marble and granite options in different colours and
            designs. Call us to know more about any stone.
          </p>

          {/* CTAs */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-2.5">
            <Link
              href="#collections"
              className="group inline-flex w-full items-center justify-center gap-2 bg-secondary px-5 py-3.5 text-[10px] font-semibold text-white transition hover:bg-white hover:text-primary sm:w-auto sm:justify-start sm:py-3"
            >
              VIEW STONES
              <ArrowUpRight size={14} />
            </Link>

            <Link
              href="#contact"
              className="inline-flex w-full items-center justify-center border border-white/50 px-5 py-3.5 text-[10px] font-semibold text-white transition hover:bg-white hover:text-primary sm:w-auto sm:py-3"
            >
              CONTACT US
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Information - Desktop */}
      <div className="absolute inset-x-0 bottom-0 z-10 hidden border-t border-white/20 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <p className="text-[9px] tracking-[1.5px] text-white/65">
            MARBLE & GRANITE • PASOOND, RAJASTHAN
          </p>

          <Link
            href="#about"
            className="flex items-center gap-2 text-[9px] tracking-wider text-white/80 transition hover:text-secondary"
          >
            KNOW MORE
            <ArrowDown size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}