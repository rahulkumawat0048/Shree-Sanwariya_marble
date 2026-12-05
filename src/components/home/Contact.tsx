"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, MessageCircle, Send, ArrowUpRight } from "lucide-react";

const whatsappNumber = "918079069156";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    requirement: "JK White",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = `Hello Shree Sanwariya Marble & Granite!\nName: ${form.name}\nPhone: ${form.phone}\nStone: ${form.requirement}\nMessage: ${form.message}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="bg-[#F0EDE6] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-7xl px-3">
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-secondary" />
            <span className="text-[9px] font-semibold tracking-[2px] text-secondary">CONTACT US</span>
          </div>
          <h2 className="font-display text-3xl font-medium text-primary sm:text-4xl">
            Need a Stone? <span className="italic text-secondary">Talk to Us.</span>
          </h2>
          <p className="mt-2 max-w-lg text-xs leading-6 text-muted">
            Call us or send your details. We will get back to you.
          </p>
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-primary p-5 text-white sm:p-6">
            <h3 className="font-display text-2xl">Our Details</h3>
            <div className="mt-6 space-y-5">
              <div className="flex gap-3">
                <MapPin size={18} className="shrink-0 text-secondary" />
                <div>
                  <p className="text-xs font-medium">Shop Address</p>
                  <p className="mt-1 text-[11px] leading-5 text-white/60">Pasoon, NH-8, Rajasthan, India</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone size={18} className="shrink-0 text-secondary" />
                <div>
                  <p className="text-xs font-medium">Phone Number</p>
                  <a href="tel:+918079069156" className="mt-1 block text-[11px] text-white/60 hover:text-secondary">+91 80790 69156</a>
                </div>
              </div>
            </div>
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" className="mt-7 flex items-center justify-center gap-2 bg-secondary px-4 py-3 text-[10px] font-semibold text-white transition hover:bg-white hover:text-primary">
              <MessageCircle size={15} /> CHAT ON WHATSAPP <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="bg-white p-5 sm:p-6">
            <h3 className="font-display text-2xl text-primary">Send a Message</h3>
            <p className="mt-1 text-[11px] text-muted">Fill in the details and send them on WhatsApp.</p>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-[10px] font-semibold text-primary">
                YOUR NAME
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" className="mt-1.5 w-full border-b border-border bg-transparent py-2.5 text-xs font-normal outline-none placeholder:text-muted/60 focus:border-secondary" />
              </label>
              <label className="block text-[10px] font-semibold text-primary">
                PHONE NUMBER
                <input required type="tel" pattern="[0-9+\-\s]{10,15}" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Enter phone number" className="mt-1.5 w-full border-b border-border bg-transparent py-2.5 text-xs font-normal outline-none placeholder:text-muted/60 focus:border-secondary" />
              </label>
              <label className="block text-[10px] font-semibold text-primary sm:col-span-2">
                STONE YOU LIKE
                <select value={form.requirement} onChange={(e) => setForm({ ...form, requirement: e.target.value })} className="mt-1.5 w-full border-b border-border bg-transparent py-2.5 text-xs font-normal outline-none focus:border-secondary">
                  {["JK White", "Lakha Granite", "Blackotra", "Lafatra", "Granite", "Nirjna 100% White", "Ashapur White", "Green Granite", "Lal Granite", "South Black Granite", "Other"].map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
              <label className="block text-[10px] font-semibold text-primary sm:col-span-2">
                MESSAGE
                <textarea rows={2} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What do you need?" className="mt-1.5 w-full resize-none border-b border-border bg-transparent py-2.5 text-xs font-normal outline-none placeholder:text-muted/60 focus:border-secondary" />
              </label>
              <button type="submit" className="flex items-center justify-center gap-2 bg-primary px-5 py-3 text-[10px] font-semibold text-white transition hover:bg-secondary sm:col-span-2">
                SEND ON WHATSAPP <Send size={13} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-5 overflow-hidden border border-border bg-white">
          <iframe
            title="Shree Sanwariya Marble and Granite location"
            src="https://www.google.com/maps?q=Pasoon,NH-8,Rajasthan&output=embed"
            width="100%"
            height="280"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full"
          />
        </div>
      </div>
    </section>
  );
}
