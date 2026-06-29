"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Tag } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { events } from "@/data/events";
import Link from "next/link";

const cats = [
  { id: "all", label: "All Events" },
  { id: "live-music", label: "Live Music" },
  { id: "deals", label: "Deals & Offers" },
  { id: "special-nights", label: "Special Nights" },
];

export default function EventsPage() {
  const [active, setActive] = useState("all");
  const filtered = events.filter(e => active === "all" || e.category === active);
  return (
    <>
      <section className="pt-40 pb-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=1920&q=80" alt="Events" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-espresso/80" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">What&apos;s On</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              Events & <span className="italic">Experiences</span>
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-xl mx-auto">
              From jazz nights to exclusive dinners — there&apos;s always something special happening at Shamail.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-[72px] z-30 bg-warm-white/95 dark:bg-espresso/95 backdrop-blur-md border-b border-border-soft dark:border-warm-white/10 py-4">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex gap-2 overflow-x-auto">
          {cats.map(cat => (
            <button key={cat.id} onClick={() => setActive(cat.id)}
              className={`px-5 py-2 rounded-full text-small font-medium whitespace-nowrap transition-all ${active === cat.id ? "bg-coffee-brown text-warm-white" : "bg-light-cream dark:bg-espresso-light text-text-secondary dark:text-warm-white/60 hover:bg-border-soft"}`}>
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Featured */}
          {active === "all" && (
            <FadeIn className="mb-12">
              <div className="relative rounded-2xl overflow-hidden">
                <div className="relative aspect-[21/9]">
                  <Image src={events.find(e => e.featured)?.image || events[0].image} alt="Featured Event" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 to-transparent" />
                </div>
                <div className="absolute inset-0 flex items-center p-10 md:p-16">
                  <div className="max-w-xl">
                    <span className="inline-block px-3 py-1 bg-coffee-brown text-warm-white text-caption tracking-widest uppercase rounded-full mb-4">Featured Event</span>
                    <h2 className="font-serif text-h1 font-light text-warm-white mb-3">{events[0].title}</h2>
                    <p className="text-body text-warm-white/70 mb-6 leading-relaxed">{events[0].description}</p>
                    <div className="flex flex-wrap gap-4 text-warm-white/60 text-small mb-6">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{events[0].date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{events[0].time}</span>
                      {events[0].price && <span className="flex items-center gap-1.5"><Tag className="w-4 h-4" />{events[0].price}</span>}
                    </div>
                    <Link href="/reserve" className="inline-flex items-center gap-2 px-8 py-3.5 bg-coffee-brown text-warm-white rounded-md hover:bg-coffee-light transition-colors font-medium">
                      Reserve Your Spot
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event, i) => (
                <FadeIn key={event.id} delay={i * 0.08}>
                  <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }}
                    className="group rounded-xl overflow-hidden bg-warm-white dark:bg-espresso-light border border-border-soft dark:border-warm-white/5 shadow-luxury hover:shadow-luxury-lg transition-all duration-300 h-full flex flex-col">
                    <div className="relative aspect-[16/9] img-reveal overflow-hidden">
                      <Image src={event.image} alt={event.title} fill className="object-cover" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className={`px-2.5 py-1 text-[11px] tracking-wider uppercase rounded-full font-medium text-warm-white ${
                          event.category === "live-music" ? "bg-purple-600" : event.category === "deals" ? "bg-muted-olive" : "bg-coffee-brown"
                        }`}>
                          {event.category === "live-music" ? "Live Music" : event.category === "deals" ? "Deal" : "Special Night"}
                        </span>
                        {event.featured && <span className="px-2.5 py-1 bg-coffee-brown text-warm-white text-[11px] tracking-wider uppercase rounded-full font-medium">Featured</span>}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="font-serif text-h5 font-light text-text-primary dark:text-warm-white mb-1">{event.title}</h3>
                      <p className="text-small text-coffee-brown dark:text-coffee-light mb-3">{event.subtitle}</p>
                      <p className="text-small text-text-secondary dark:text-warm-white/60 leading-relaxed line-clamp-2 flex-1 mb-5">{event.description}</p>
                      <div className="flex flex-wrap gap-3 text-caption text-text-muted mb-5">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{event.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{event.time}</span>
                        {event.price && <span className="flex items-center gap-1 text-coffee-brown font-medium"><Tag className="w-3.5 h-3.5" />{event.price}</span>}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {event.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 bg-light-cream dark:bg-espresso text-[11px] text-text-secondary dark:text-warm-white/50 rounded-full">{tag}</span>
                        ))}
                      </div>
                      <Link href="/reserve" className="block text-center py-2.5 border border-coffee-brown text-coffee-brown rounded-lg text-small font-medium hover:bg-coffee-brown hover:text-warm-white transition-colors">
                        Book Now
                      </Link>
                    </div>
                  </motion.div>
                </FadeIn>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
