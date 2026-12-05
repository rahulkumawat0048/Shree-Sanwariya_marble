import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Globe2 } from "lucide-react";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Our Stones", href: "#collections" },
  { name: "Godown & Factory", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1B19] text-white">
      <div className="mx-auto w-full max-w-7xl px-3 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <Link href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center border border-secondary text-secondary">
                <span className="font-display text-2xl">S</span>
              </span>
              <span>
                <span className="block font-display text-lg">SHREE SANWARIYA</span>
                <span className="block text-[8px] tracking-[2px] text-white/50">MARBLE & GRANITE</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[11px] leading-5 text-white/55">
              Marble and granite options for your home, shop and other spaces.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-[10px] font-semibold tracking-[1.5px] text-secondary">QUICK LINKS</h3>
            <div className="space-y-2.5">
              {footerLinks.map((link) => (
                <Link key={link.name} href={link.href} className="flex w-fit items-center gap-1.5 text-[11px] text-white/60 hover:text-secondary">
                  {link.name} <ArrowUpRight size={11} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-[10px] font-semibold tracking-[1.5px] text-secondary">CONTACT</h3>
            <div className="space-y-3">
              <p className="flex gap-3 text-[11px] leading-5 text-white/60">
                <MapPin size={15} className="mt-0.5 shrink-0 text-secondary" />
                Pasoon, NH-8, Rajasthan, India
              </p>
              <a href="tel:+918079069156" className="flex items-center gap-3 text-[11px] text-white/60 hover:text-secondary">
                <Phone size={15} className="text-secondary" />
                +91 80790 69156
              </a>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="text-[10px] text-white/45">© 2014 Shree Sanwariya Marble & Granite. All rights reserved.</p>
            <p className="flex flex-wrap items-center gap-1.5 text-[10px] text-white/55">
              Designed & Developed by
              <a href="https://nexawavedigital.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#D5AE78] transition hover:text-white">
                NexaWave Digital
              </a>
              <Globe2 size={12} className="text-[#D5AE78]" />
            </p>
          </div>
          <Link href="#home" className="flex items-center gap-1 text-[10px] text-white/50 hover:text-secondary">
            BACK TO TOP <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
