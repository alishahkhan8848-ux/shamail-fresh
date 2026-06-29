"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

type GalleryCategory = "food" | "interior" | "events" | "customers";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  span?: "wide" | "tall" | "normal";
}

const galleryItems: GalleryItem[] = [
  { id: "g1", src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", alt: "Latte Art", category: "food", span: "wide" },
  { id: "g2", src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", alt: "Shamail Pizza", category: "food" },
  { id: "g3", src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", alt: "Smash Burger", category: "food" },
  { id: "g4", src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80", alt: "Café Interior", category: "interior", span: "wide" },
  { id: "g5", src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80", alt: "Café Lounge", category: "interior" },
  { id: "g6", src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80", alt: "Evening Ambiance", category: "interior" },
  { id: "g7", src: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80", alt: "Jazz Night", category: "events", span: "wide" },
  { id: "g8", src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80", alt: "Special Event", category: "events" },
  { id: "g9", src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80", alt: "Dessert Plating", category: "food" },
  { id: "g10", src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=80", alt: "BBQ Grill", category: "food" },
  { id: "g11", src: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80", alt: "Lotus Shake", category: "food" },
  { id: "g12", src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80", alt: "Acoustic Night", category: "events" },
  { id: "g13", src: "https://images.unsplash.com/photo-1524601500432-1e1a4c71d692?w=800&q=80", alt: "Happy Guests", category: "customers", span: "wide" },
  { id: "g14", src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80", alt: "Students at Café", category: "customers" },
  { id: "g15", src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80", alt: "Coffee Lovers", category: "customers" },
  { id: "g16", src: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=800&q=80", alt: "Flat White", category: "food" },
];

const categories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food & Drinks" },
  { id: "interior", label: "Interior" },
  { id: "events", label: "Events" },
  { id: "customers", label: "Customers" },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = galleryItems.filter(
    (item) => activeFilter === "all" || item.category === activeFilter
  );

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
  const nextImage = () =>
    setLightboxIndex((prev) => (prev !== null ? Math.min(filtered.length - 1, prev + 1) : null));

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-espresso relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1920&q=80"
            alt="Gallery"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">Visual Stories</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              The <span className="italic">Gallery</span>
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-xl mx-auto">
              A curated visual journey through Shamail&apos;s world — from the 
              perfect espresso to unforgettable evenings.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-[72px] z-30 bg-warm-white/95 dark:bg-espresso/95 backdrop-blur-md border-b border-border-soft dark:border-warm-white/10 py-4">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-small font-medium whitespace-nowrap transition-all duration-200 ${
                activeFilter === cat.id
                  ? "bg-coffee-brown text-warm-white"
                  : "bg-light-cream dark:bg-espresso-light text-text-secondary dark:text-warm-white/60 hover:bg-border-soft"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4"
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-lg img-reveal"
                  onClick={() => openLightbox(i)}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={item.span === "wide" ? 500 : 400}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/30 transition-colors duration-300 flex items-end p-5">
                    <p className="text-warm-white font-medium text-small opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transform">
                      {item.alt}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-espresso/95 flex items-center justify-center p-6"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-warm-white/20 flex items-center justify-center text-warm-white hover:bg-warm-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-6 w-10 h-10 rounded-full border border-warm-white/20 flex items-center justify-center text-warm-white hover:bg-warm-white/10 transition-colors disabled:opacity-30"
              disabled={lightboxIndex === 0}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl max-h-[80vh] relative rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filtered[lightboxIndex].src.replace("w=800", "w=1200")}
                alt={filtered[lightboxIndex].alt}
                width={1200}
                height={800}
                className="object-contain max-h-[80vh] w-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-espresso/80">
                <p className="text-warm-white font-medium">{filtered[lightboxIndex].alt}</p>
                <p className="text-warm-white/50 text-caption capitalize">{filtered[lightboxIndex].category}</p>
              </div>
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-6 w-10 h-10 rounded-full border border-warm-white/20 flex items-center justify-center text-warm-white hover:bg-warm-white/10 transition-colors disabled:opacity-30"
              disabled={lightboxIndex === filtered.length - 1}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
