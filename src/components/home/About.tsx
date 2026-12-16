"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MapPin, Phone, Clock, Star } from "lucide-react";
import { motion } from "motion/react";

const points = [
  "Wide range of premium marble & granite",
  "Natural colours and unique patterns",
  "Expert guidance to choose the right stone",
  "Conveniently located on NH-8, Pasoond",
];

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:gap-16 lg:px-8">
        
        {/* Left Side: Image & Floating Badge */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-xl">
            <Image 
              src="/images/showroom/marble-showcase.jpg" 
              alt="Natural stone surface at Shree Sanwariya Marble & Granite" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw" 
              className="object-fill transition-transform duration-700 hover:scale-105" 
            />
            {/* Subtle overlay for better badge readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
          
          {/* Floating Rating Badge (Using real Google Maps data) */}
          <div className="absolute -bottom-5 -right-2 sm:right-6 bg-primary px-5 py-4 text-white shadow-lg">
            <div className="flex items-center gap-1 mb-1 text-secondary">
              <Star size={14} className="fill-secondary" />
              <Star size={14} className="fill-secondary" />
              <Star size={14} className="fill-secondary" />
              <Star size={14} className="fill-secondary" />
              <Star size={14} className="fill-secondary" />
            </div>
            <p className="font-display text-lg italic text-secondary">4.8 Rating</p>
            <p className="text-[9px] tracking-[1.5px] text-white/70 uppercase">By Local Customers</p>
          </div>
        </motion.div>

        {/* Right Side: Content & Real Shop Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="min-w-0"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-secondary" />
            <span className="text-[10px] font-semibold tracking-[2.5px] text-secondary uppercase">About Our Shop</span>
          </div>

          <h2 className="font-display text-3xl leading-[1.15] font-medium text-primary sm:text-4xl lg:text-5xl">
            Shree Sanwariya
            <span className="block italic text-secondary mt-1">Marble & Granite.</span>
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-[15px]">
            Located on the highway in Pasoond, Rajasthan, we supply high-quality 
            natural stones for homes, shops, and commercial spaces. Visit our 
            godown to see and feel the actual stone before making a decision.
          </p>

          {/* Key Points Grid */}
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Check size={14} strokeWidth={3} />
                </span>
                <span className="text-[13px] leading-snug text-primary font-medium">{point}</span>
              </div>
            ))}
          </div>

          {/* Shop Details Card (Real Data from Google Maps) */}
          <div className="mt-8 border border-border/60 bg-white p-5 shadow-sm">
            <h3 className="text-[11px] font-bold tracking-wider text-primary uppercase mb-4 border-b border-border/50 pb-2">
              Visit Our Store
            </h3>
            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-primary">4V85+5GW, NH-8, Pasoond</p>
                  <p className="text-[11px] text-muted mt-0.5">Rajasthan 313333</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-secondary shrink-0" />
                <div>
                  <a href="tel:080790 69156" className="text-xs font-semibold text-primary hover:text-secondary transition-colors block">
                   +91 80790 69156
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-secondary shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-primary">Open 24 Hours</p>
                  <p className="text-[10px] text-green-600 font-medium mt-0.5">Always available</p>
                </div>
              </div>
            </div>
          </div>

          <Link 
            href="#collections" 
            className="group mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-[11px] font-semibold tracking-wide text-white transition hover:bg-secondary"
          >
            SEE OUR STONES 
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
