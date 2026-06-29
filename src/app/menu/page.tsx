"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { menuItems, menuCategories } from "@/data/menu";
import { formatPrice } from "@/lib/utils";
import type { Metadata } from "next";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("coffee");
  const [search, setSearch] = useState("");
  const [favourites, setFavourites] = useState<string[]>([]);

  const filtered = menuItems.filter((item) => {
    const matchCat = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleFav = (id: string) =>
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80"
            alt="Menu background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-espresso/80" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">Our Menu</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              A Menu Built on<br />
              <span className="italic">Obsession</span>
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-xl mx-auto">
              Every item crafted with care, every flavour considered. 
              Explore the full breadth of what Shamail has to offer.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Category Filter & Search */}
      <section className="sticky top-[72px] z-30 bg-warm-white/95 dark:bg-espresso/95 backdrop-blur-md border-b border-border-soft dark:border-warm-white/10 py-4">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <button
                onClick={() => setActiveCategory("all")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-small font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === "all"
                    ? "bg-coffee-brown text-warm-white"
                    : "bg-light-cream dark:bg-espresso-light text-text-secondary dark:text-warm-white/60 hover:bg-border-soft"
                }`}
              >
                All Items
              </button>
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-small font-medium whitespace-nowrap transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-coffee-brown text-warm-white"
                      : "bg-light-cream dark:bg-espresso-light text-text-secondary dark:text-warm-white/60 hover:bg-border-soft"
                  }`}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search menu..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 bg-light-cream dark:bg-espresso-light border border-border-soft dark:border-warm-white/10 rounded-full text-small text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors w-56"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="font-serif text-h4 text-text-secondary dark:text-warm-white/60">No items found</p>
              <p className="text-body text-text-muted mt-2">Try adjusting your search or filter</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + search}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filtered.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    whileHover={{ y: -4 }}
                    className="group bg-warm-white dark:bg-espresso-light rounded-lg overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-300 border border-border-soft dark:border-warm-white/5"
                  >
                    <div className="relative aspect-[4/3] img-reveal overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                      {item.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 bg-coffee-brown text-warm-white text-[11px] tracking-wider uppercase rounded-full font-medium">
                          {item.badge}
                        </span>
                      )}
                      <button
                        onClick={() => toggleFav(item.id)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-warm-white/90 flex items-center justify-center hover:scale-110 transition-transform"
                        aria-label="Add to favourites"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            favourites.includes(item.id)
                              ? "fill-red-500 text-red-500"
                              : "text-text-secondary"
                          }`}
                        />
                      </button>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="font-serif text-h5 font-light text-text-primary dark:text-warm-white leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-semibold text-coffee-brown whitespace-nowrap text-small pt-0.5">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <p className="text-small text-text-secondary dark:text-warm-white/50 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </>
  );
}
