"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { reviews } from "@/data/reviews";
import Link from "next/link";

export default function ReviewsPage() {
  const avgRating = (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1);
  return (
    <>
      <section className="pt-40 pb-24 bg-espresso relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80" alt="Reviews" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">What Guests Say</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              Stories of <span className="italic">Delight</span>
            </h1>
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-coffee-light text-coffee-light" />)}
              </div>
              <span className="font-serif text-h3 text-warm-white ml-2">{avgRating}</span>
              <span className="text-warm-white/50 text-body">/ 5 · Google Reviews</span>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Featured review */}
          <FadeIn className="mb-16">
            <div className="relative rounded-2xl overflow-hidden bg-light-cream dark:bg-espresso-light p-10 md:p-16 border border-border-soft dark:border-warm-white/10">
              <Quote className="absolute top-8 left-8 w-16 h-16 text-coffee-brown/10" />
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <div className="flex justify-center gap-1 mb-6">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-coffee-brown text-coffee-brown" />)}
                </div>
                <p className="font-serif text-h3 font-light text-text-primary dark:text-warm-white italic leading-relaxed mb-8">
                  &ldquo;{reviews[0].text}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-coffee-brown flex items-center justify-center text-warm-white font-semibold">{reviews[0].avatar}</div>
                  <div className="text-left">
                    <div className="font-medium text-text-primary dark:text-warm-white">{reviews[0].name}</div>
                    <div className="text-caption text-text-muted">{reviews[0].location} · {reviews[0].date}</div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Reviews grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(1).map((review, i) => (
              <FadeIn key={review.id} delay={i * 0.08}>
                <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }}
                  className="bg-warm-white dark:bg-espresso-light rounded-xl p-7 shadow-luxury hover:shadow-luxury-lg transition-all duration-300 border border-border-soft dark:border-warm-white/5 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-coffee-brown text-coffee-brown" />
                      ))}
                    </div>
                    <span className="text-caption text-text-muted capitalize px-2 py-0.5 rounded-full bg-light-cream dark:bg-espresso text-[10px] tracking-widest uppercase">{review.platform}</span>
                  </div>
                  <p className="text-body text-text-secondary dark:text-warm-white/70 leading-relaxed italic flex-1 mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border-soft dark:border-warm-white/10">
                    <div className="w-10 h-10 rounded-full bg-coffee-brown flex items-center justify-center text-warm-white font-semibold text-small">{review.avatar}</div>
                    <div>
                      <div className="font-medium text-text-primary dark:text-warm-white text-small">{review.name}</div>
                      <div className="text-caption text-text-muted">{review.location ? `${review.location} · ` : ""}{review.date}</div>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>

          {/* CTA */}
          <FadeIn className="text-center mt-20 py-16 rounded-2xl bg-espresso">
            <p className="text-caption tracking-widest uppercase text-coffee-light mb-4">Share Your Experience</p>
            <h2 className="font-serif text-h2 font-light text-warm-white mb-4">Loved Your Visit?</h2>
            <p className="text-body text-warm-white/60 mb-8 max-w-md mx-auto">Your review helps other guests discover Shamail and helps us continue improving.</p>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-brown text-warm-white rounded-md hover:bg-coffee-light transition-colors font-medium tracking-wide">
              Leave a Google Review
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
