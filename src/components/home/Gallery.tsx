"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const selectedImage = galleryImages.find((item) => item.id === activeImage);

  const changeImage = (direction: number) => {
    if (activeImage === null) return;
    const index = galleryImages.findIndex((item) => item.id === activeImage);
    const next = (index + direction + galleryImages.length) % galleryImages.length;
    setActiveImage(galleryImages[next].id);
  };

  return (
    <section id="gallery" className="overflow-hidden bg-[#F3F0E9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-3">
        <div className="mb-9 flex flex-col justify-between gap-4 md:mb-11 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-secondary" />
              <span className="text-[10px] font-semibold tracking-[2px] text-secondary">A LOOK AROUND OUR PLACE</span>
            </div>
            <h2 className="font-display text-3xl font-medium leading-tight text-primary sm:text-4xl lg:text-[2.8rem]">
              See Our <span className="italic text-secondary">Godown, Factory & Stones.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted md:pb-1">
            Explore our store, godown and the marble and granite options available with us. Visit us to see the stones up close.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {galleryImages.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveImage(item.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
              className={`group relative w-full overflow-hidden rounded-sm bg-[#DED8CC] text-left shadow-sm ${
                index === 0 || index === 5 ? "aspect-[4/5]" : "aspect-[4/3]"
              }`}
              aria-label={`View ${item.title}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                <span className="text-[9px] font-semibold tracking-[1.6px] text-white/75">{item.category}</span>
                <h3 className="mt-1 font-display text-lg leading-tight text-white sm:text-xl">{item.title}</h3>
              </div>
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-black/15 text-sm text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">↗</span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          >
            <button type="button" aria-label="Close image" onClick={() => setActiveImage(null)} className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center border border-white/30 text-white">
              <X size={19} />
            </button>
            <button type="button" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); changeImage(-1); }} className="absolute left-2 z-20 flex h-10 w-10 items-center justify-center bg-white/10 text-white sm:left-6">
              <ChevronLeft size={22} />
            </button>
            <div className="relative h-[72vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <Image src={selectedImage.image} alt={selectedImage.title} fill sizes="95vw" className="object-contain" />
              <p className="absolute -bottom-8 left-0 text-sm text-white">{selectedImage.title}</p>
            </div>
            <button type="button" aria-label="Next image" onClick={(e) => { e.stopPropagation(); changeImage(1); }} className="absolute right-2 z-20 flex h-10 w-10 items-center justify-center bg-white/10 text-white sm:right-6">
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
