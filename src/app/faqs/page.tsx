"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { faqs } from "@/data/faqs";
import Link from "next/link";

const categories = Array.from(new Set(faqs.map(f => f.category)));

export default function FAQsPage() {
  const [open, setOpen] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? faqs : faqs.filter(f => f.category === activeCategory);
  return (
    <>
      <section className="pt-40 pb-24 bg-espresso relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80" alt="FAQs" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">Got Questions?</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              Frequently Asked <span className="italic">Questions</span>
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-lg mx-auto">
              Everything you need to know about Shamail Café — hours, ordering, events, and more.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          {/* Category filter */}
          <FadeIn className="flex flex-wrap gap-2 mb-12 justify-center">
            {["All", ...categories].map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-small font-medium transition-all ${activeCategory === cat ? "bg-coffee-brown text-warm-white" : "bg-light-cream dark:bg-espresso-light text-text-secondary dark:text-warm-white/60 hover:bg-border-soft"}`}>
                {cat}
              </button>
            ))}
          </FadeIn>

          {/* Accordion */}
          <div className="space-y-3">
            {filtered.map((faq, i) => (
              <FadeIn key={faq.id} delay={i * 0.05}>
                <div className={`rounded-xl border transition-colors duration-200 overflow-hidden ${open === faq.id ? "border-coffee-brown/30 bg-light-cream dark:bg-espresso-light" : "border-border-soft dark:border-warm-white/10 bg-warm-white dark:bg-espresso-light"}`}>
                  <button
                    onClick={() => setOpen(open === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between p-6 text-left group"
                    aria-expanded={open === faq.id}
                  >
                    <div className="flex items-start gap-4 flex-1 pr-4">
                      <span className="font-serif text-coffee-brown text-h5 font-light leading-none mt-0.5 flex-shrink-0">Q</span>
                      <span className="font-medium text-text-primary dark:text-warm-white text-body leading-snug">{faq.question}</span>
                    </div>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${open === faq.id ? "bg-coffee-brown text-warm-white" : "bg-light-cream dark:bg-espresso text-text-secondary dark:text-warm-white/50 group-hover:bg-coffee-brown/10"}`}>
                      {open === faq.id ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {open === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      >
                        <div className="px-6 pb-6 flex gap-4">
                          <span className="font-serif text-coffee-brown text-h5 font-light leading-none flex-shrink-0">A</span>
                          <p className="text-body text-text-secondary dark:text-warm-white/70 leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Still need help */}
          <FadeIn className="mt-16 p-10 rounded-2xl bg-espresso text-center">
            <h3 className="font-serif text-h3 font-light text-warm-white mb-3">Still Have Questions?</h3>
            <p className="text-body text-warm-white/60 mb-6">Our team is happy to help with anything not covered here.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+923001234567" className="px-6 py-3 bg-coffee-brown text-warm-white rounded-md text-small font-medium hover:bg-coffee-light transition-colors">Call Us</a>
              <Link href="/contact" className="px-6 py-3 border border-warm-white/20 text-warm-white rounded-md text-small font-medium hover:bg-warm-white/10 transition-colors">Send a Message</Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
