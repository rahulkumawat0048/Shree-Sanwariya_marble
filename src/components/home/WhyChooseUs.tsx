"use client";

import { motion } from "motion/react";
import { Gem, ShieldCheck, Layers3, Handshake, ArrowUpRight } from "lucide-react";

const features = [
  { title: "Good Variety", description: "Explore different marble and granite colours and designs.", icon: Gem },
  { title: "See Before You Choose", description: "Visit our godown and check the stone patterns in person.", icon: Layers3 },
  { title: "Helpful Guidance", description: "Tell us about your work and we will help you choose.", icon: Handshake },
  { title: "A Place to Visit", description: "Drop by our store at Pasoon, NH-8, Rajasthan.", icon: ShieldCheck },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#E9E2D5] py-16 sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#B88B55]/20" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#B88B55]/20" />
      <div className="mx-auto w-full max-w-7xl px-3">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 max-w-2xl"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-secondary" />
            <span className="text-[10px] font-semibold tracking-[2px] text-secondary">WHY CHOOSE US</span>
          </div>
          <h2 className="font-display text-3xl font-medium leading-tight text-primary sm:text-4xl lg:text-[2.8rem]">
            A Better Place to <span className="italic text-secondary">Find Your Stone.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#71695E]">
            From choosing a colour to finding the right stone for your space, we are here to help make it simple.
          </p>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07, duration: 0.45 }}
                className="group min-h-[190px] border border-[#D8CEBE] bg-[#F8F6F1] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-[0_16px_40px_rgba(64,48,30,0.08)] sm:p-7"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDE4D6] text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>
                  <span className="font-display text-xl text-[#C8BBA8]">0{index + 1}</span>
                </div>
                <h3 className="font-display text-xl text-primary sm:text-[1.35rem]">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#776F64]">{item.description}</p>
                <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold tracking-[1.5px] text-secondary">
                  SHREE SANWARIYA <ArrowUpRight size={12} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
