"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Star, MapPin, Clock, Phone } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import { menuItems } from "@/data/menu";
import { reviews } from "@/data/reviews";
import { formatPrice } from "@/lib/utils";

const featuredItems = menuItems.filter((i) => i.featured).slice(0, 6);
const featuredReviews = reviews.slice(0, 3);

function SteamSVG() {
  return (
    <svg width="60" height="80" viewBox="0 0 60 80" className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-70">
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${20 + i * 10} 80 Q${15 + i * 10} 55 ${25 + i * 8} 30 Q${30 + i * 5} 10 ${20 + i * 10} 0`}
          fill="none"
          stroke="#5B4636"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="steam-line"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </svg>
  );
}

function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=90"
          alt="Shamail Café interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/60 to-espresso/20" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="block w-8 h-px bg-coffee-light" />
            <span className="text-caption tracking-[0.3em] uppercase text-coffee-light font-medium">
              Est. 2022 · Sahiwal, Pakistan
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-serif text-display font-light text-warm-white leading-[1.05] mb-6"
          >
            Where Every<br />
            <span className="italic text-coffee-light">Cup</span> Tells<br />
            a Story.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-body-lg text-warm-white/70 leading-relaxed mb-10 max-w-lg"
          >
            Sahiwal&apos;s most refined café and grill experience. Artisan coffee, 
            gourmet food, and an ambiance that makes every moment extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/menu"
              className="group flex items-center gap-2 px-8 py-4 bg-coffee-brown text-warm-white font-medium rounded-md hover:bg-coffee-light transition-all duration-300 tracking-wide"
            >
              Explore Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/reserve"
              className="flex items-center gap-2 px-8 py-4 border border-warm-white/30 text-warm-white font-medium rounded-md hover:bg-warm-white/10 transition-all duration-300 tracking-wide backdrop-blur-sm"
            >
              Reserve Table
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="flex gap-10 mt-16 pt-8 border-t border-warm-white/10"
          >
            {[
              { value: "4.9★", label: "Google Rating" },
              { value: "200+", label: "Menu Items" },
              { value: "50K+", label: "Happy Guests" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="font-serif text-h3 text-warm-white font-light">{value}</div>
                <div className="text-caption text-warm-white/50 tracking-widest uppercase">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-caption tracking-widest uppercase text-warm-white/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-warm-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section className="section-padding bg-light-cream dark:bg-espresso-light">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border-soft dark:bg-warm-white/10">
          {[
            {
              icon: "☕",
              title: "Artisan Coffee",
              desc: "Single-origin beans, roasted in-house, extracted with precision and care for every cup.",
            },
            {
              icon: "🔥",
              title: "Live Fire BBQ",
              desc: "Real charcoal. Real smoke. Authentic flavors from time-honored techniques passed through generations.",
            },
            {
              icon: "🌙",
              title: "Evening Experiences",
              desc: "Weekly live music, curated dinners, and rooftop starlight nights that transform an evening out.",
            },
          ].map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.15} className="bg-warm-white dark:bg-espresso p-10 lg:p-14">
              <div className="text-4xl mb-6">{feature.icon}</div>
              <h3 className="font-serif text-h4 text-text-primary dark:text-warm-white mb-3">{feature.title}</h3>
              <p className="text-body text-text-secondary dark:text-warm-white/60 leading-relaxed">{feature.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSnippet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image */}
          <FadeIn direction="left" className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-luxury-lg img-reveal">
              <Image
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80"
                alt="Shamail Café interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 bottom-16 glass rounded-xl p-5 shadow-luxury-lg"
            >
              <div className="text-3xl mb-1">☕</div>
              <div className="font-serif text-h5 text-text-primary">Est. 2022</div>
              <div className="text-caption text-text-secondary tracking-wide">Sahiwal, Pakistan</div>
            </motion.div>
          </FadeIn>

          {/* Content */}
          <FadeIn direction="right">
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-brown mb-4">Our Story</span>
            <h2 className="font-serif text-h1 font-light text-text-primary dark:text-warm-white mb-6 leading-tight">
              Born from a passion for<br />
              <span className="italic">extraordinary</span> moments
            </h2>
            <p className="text-body-lg text-text-secondary dark:text-warm-white/70 leading-relaxed mb-6">
              Shamail Café was born from a simple belief: that Sahiwal deserved a café 
              that didn&apos;t feel like settling. A place where the coffee rivals any 
              specialty café in the world, the food is made with integrity, and the 
              atmosphere makes every visit feel like a celebration.
            </p>
            <p className="text-body text-text-secondary dark:text-warm-white/60 leading-relaxed mb-10">
              From our house-roasted espresso blends to the charcoal-fired BBQ platters 
              that draw guests from across Punjab, everything at Shamail is made with 
              purpose — and served with genuine warmth.
            </p>
            <Link
              href="/about"
              className="group flex items-center gap-2 text-coffee-brown font-medium animated-underline w-fit"
            >
              Read our full story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function FeaturedMenu() {
  return (
    <section className="section-padding bg-espresso">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <FadeIn className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">From the Kitchen</span>
            <h2 className="font-serif text-h1 font-light text-warm-white leading-tight">
              House<br />
              <span className="italic">Favourites</span>
            </h2>
          </div>
          <Link
            href="/menu"
            className="group flex items-center gap-2 text-warm-white/60 hover:text-warm-white transition-colors"
          >
            View full menu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group rounded-lg overflow-hidden bg-espresso-light hover:shadow-luxury-dark transition-all duration-300"
              >
                <div className="relative aspect-[4/3] img-reveal overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                  {item.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-coffee-brown text-warm-white text-caption tracking-widest uppercase rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-serif text-h5 text-warm-white font-light">{item.name}</h3>
                    <span className="font-medium text-coffee-light whitespace-nowrap">{formatPrice(item.price)}</span>
                  </div>
                  <p className="text-small text-warm-white/50 leading-relaxed line-clamp-2">{item.description}</p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsSnippet() {
  return (
    <section className="section-padding bg-light-cream dark:bg-espresso-light">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <FadeIn className="text-center mb-16">
          <span className="block text-caption tracking-[0.3em] uppercase text-coffee-brown mb-4">What Guests Say</span>
          <h2 className="font-serif text-h1 font-light text-text-primary dark:text-warm-white">
            Stories of <span className="italic">Delight</span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredReviews.map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.12}>
              <div className="bg-warm-white dark:bg-espresso rounded-lg p-8 shadow-luxury h-full">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-coffee-brown text-coffee-brown" />
                  ))}
                </div>
                <p className="text-body text-text-secondary dark:text-warm-white/70 leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-coffee-brown flex items-center justify-center text-warm-white font-semibold text-small">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-text-primary dark:text-warm-white text-small">{review.name}</div>
                    <div className="text-caption text-text-muted">{review.date}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="text-center mt-12">
          <Link
            href="/reviews"
            className="group inline-flex items-center gap-2 text-coffee-brown font-medium animated-underline"
          >
            Read all reviews
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920&q=80"
          alt="Shamail Café ambiance"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-espresso/80" />
      </div>
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <FadeIn>
          <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-6">Make a Reservation</span>
          <h2 className="font-serif text-display font-light text-warm-white mb-6">
            Reserve Your<br />
            <span className="italic">Perfect Evening</span>
          </h2>
          <p className="text-body-lg text-warm-white/70 mb-10 max-w-lg mx-auto">
            Whether it&apos;s a quiet coffee for one or a memorable dinner for many, 
            your table at Shamail awaits.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/reserve"
              className="px-10 py-4 bg-coffee-brown text-warm-white font-medium rounded-md hover:bg-coffee-light transition-colors tracking-wide"
            >
              Book a Table
            </Link>
            <a
              href="tel:+923001234567"
              className="flex items-center gap-2 px-8 py-4 border border-warm-white/30 text-warm-white rounded-md hover:bg-warm-white/10 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Us
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function InfoBar() {
  return (
    <section className="py-12 bg-coffee-brown">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: MapPin, title: "Location", info: "Plot 14, Main Boulevard, Sahiwal" },
            { icon: Clock, title: "Hours", info: "Mon–Thu 10AM–11PM · Fri–Sat 10AM–12AM" },
            { icon: Phone, title: "Reservations", info: "+92 300 123 4567" },
          ].map(({ icon: Icon, title, info }) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <Icon className="w-5 h-5 text-warm-white/60" />
              <div className="text-caption tracking-widest uppercase text-warm-white/40">{title}</div>
              <div className="text-small text-warm-white font-medium">{info}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureSection />
      <AboutSnippet />
      <FeaturedMenu />
      <ReviewsSnippet />
      <CTASection />
      <InfoBar />
    </>
  );
}
