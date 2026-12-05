"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { collections } from "@/data/collections";

export default function Collections() {
  return (
    <section id="collections" className="bg-[#F0EDE6] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-6">
        
        {/* Header Section */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-px w-8 bg-secondary" />
              <span className="text-[10px] font-semibold tracking-[2px] text-secondary uppercase sm:text-[11px]">
                Our Stone Collection
              </span>
            </div>
            <h2 className="font-display text-4xl font-medium leading-[1.1] text-primary sm:text-5xl lg:text-[3.4rem]">
              Choose Your <span className="italic text-secondary">Stone.</span>
            </h2>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted sm:text-sm">
              Explore some of the premium marble and granite options available at our shop.
            </p>
          </div>
          <div className="shrink-0 sm:pb-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-3.5 py-1.5 text-[10px] font-medium tracking-wider text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              {collections.length} STONE OPTIONS
            </span>
          </div>
        </div>

        {/* Compact Grid Section - 5 columns on large screens */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5 lg:gap-4">
          {collections.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: (index % 5) * 0.05 }}
              className="h-full"
            >
              <Link href="#contact" className="group flex h-full flex-col bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
                {/* Image Container - Reduced aspect ratio for compact look */}
                <div className="relative aspect-square overflow-hidden bg-[#ded8cd]">
                  <Image
                    src={item.image}
                    alt={`${item.name} stone sample`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute left-2 top-2 bg-black/60 backdrop-blur-sm px-1.5 py-0.5 text-[7px] font-medium tracking-wider text-white sm:text-[8px]">
                    {item.category}
                  </span>
                </div>

                {/* Text Container - Tighter padding */}
                <div className="flex flex-1 items-start justify-between gap-1.5 p-2.5 sm:p-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] leading-tight text-primary sm:text-base truncate">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[9px] leading-3.5 text-muted line-clamp-2 sm:text-[10px]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0EDE6] text-primary transition-all duration-300 group-hover:bg-secondary group-hover:text-white sm:h-7 sm:w-7">
                    <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <Link 
            href="#contact" 
            className="group inline-flex items-center gap-2 bg-primary px-5 py-3 text-[10px] font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-secondary sm:px-6 sm:text-[11px]"
          >
            ASK ABOUT A STONE 
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}