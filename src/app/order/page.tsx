"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Clock, MapPin, Bike, ShoppingBag, Phone } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";

const orderOptions = [
  {
    id: "foodpanda",
    title: "FoodPanda",
    subtitle: "Delivery to Your Door",
    description:
      "Order via FoodPanda for fast, tracked delivery anywhere in Sahiwal. Real-time order tracking, estimated delivery time, and secure payment. Available 11AM to 10PM daily.",
    icon: "🐼",
    color: "from-pink-500/20 to-pink-600/5",
    border: "border-pink-200 dark:border-pink-900/30",
    cta: "Order on FoodPanda",
    href: "https://www.foodpanda.pk",
    external: true,
    time: "30–45 min delivery",
  },
  {
    id: "pickup",
    title: "Self Pickup",
    subtitle: "Ready in 15 Minutes",
    description:
      "Place your order, we prepare it fresh, and you collect it from our counter at your convenience. No wait, no queue. Your order is ready when you arrive.",
    icon: "🛍️",
    color: "from-coffee-brown/10 to-coffee-brown/5",
    border: "border-coffee-brown/20",
    cta: "Call to Order Pickup",
    href: "tel:+923001234567",
    external: false,
    time: "Ready in 15 min",
  },
  {
    id: "delivery",
    title: "Direct Delivery",
    subtitle: "Call & We Deliver",
    description:
      "For large orders, catering, or delivery to locations beyond standard zones, call us directly. We accommodate corporate orders, event catering, and special bulk requests.",
    icon: "🛵",
    color: "from-muted-olive/10 to-muted-olive/5",
    border: "border-muted-olive/20",
    cta: "Call for Delivery",
    href: "tel:+923001234567",
    external: false,
    time: "45–60 min",
  },
];

export default function OrderPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-espresso relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=1920&q=80"
            alt="Order food"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">Satisfy Your Cravings</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              Order <span className="italic">Shamail</span><br />
              Your Way
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-xl mx-auto">
              Delivery, pickup, or call — we bring the Shamail experience 
              to wherever you are in Sahiwal.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Order Options */}
      <section id="foodpanda" className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {orderOptions.map((option, i) => (
              <FadeIn key={option.id} delay={i * 0.15}>
                <div
                  id={option.id}
                  className={`h-full rounded-xl border ${option.border} bg-gradient-to-b ${option.color} p-8 flex flex-col`}
                >
                  <div className="text-5xl mb-6">{option.icon}</div>
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-3.5 h-3.5 text-text-muted" />
                    <span className="text-caption text-text-muted tracking-wide">{option.time}</span>
                  </div>
                  <h2 className="font-serif text-h3 text-text-primary dark:text-warm-white font-light mb-1">
                    {option.title}
                  </h2>
                  <p className="text-small text-coffee-brown dark:text-coffee-light font-medium mb-4">
                    {option.subtitle}
                  </p>
                  <p className="text-body text-text-secondary dark:text-warm-white/60 leading-relaxed flex-1 mb-8">
                    {option.description}
                  </p>
                  {option.external ? (
                    <a
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 py-3.5 bg-coffee-brown text-warm-white rounded-lg font-medium hover:bg-coffee-light transition-colors tracking-wide"
                    >
                      {option.cta}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <a
                      href={option.href}
                      className="flex items-center justify-center gap-2 py-3.5 bg-coffee-brown text-warm-white rounded-lg font-medium hover:bg-coffee-light transition-colors tracking-wide"
                    >
                      {option.cta}
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Delivery Zone */}
          <FadeIn>
            <div className="rounded-xl overflow-hidden border border-border-soft dark:border-warm-white/10">
              <div className="bg-light-cream dark:bg-espresso-light p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                  <span className="block text-caption tracking-[0.3em] uppercase text-coffee-brown mb-4">Delivery Zone</span>
                  <h2 className="font-serif text-h2 font-light text-text-primary dark:text-warm-white mb-4">
                    We Deliver Across Sahiwal
                  </h2>
                  <p className="text-body text-text-secondary dark:text-warm-white/60 leading-relaxed mb-6">
                    Our delivery covers the entire city of Sahiwal. For areas further out 
                    or large catering orders, please call us directly to arrange delivery.
                  </p>
                  <div className="space-y-3">
                    {[
                      { icon: MapPin, text: "All major areas of Sahiwal covered" },
                      { icon: Clock, text: "Delivery hours: 11:00 AM – 10:00 PM" },
                      { icon: Bike, text: "Tracked delivery via FoodPanda" },
                      { icon: ShoppingBag, text: "Minimum order: PKR 500" },
                    ].map(({ icon: Icon, text }) => (
                      <div key={text} className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-coffee-brown flex-shrink-0" />
                        <span className="text-small text-text-secondary dark:text-warm-white/60">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-serif text-h5 text-text-primary dark:text-warm-white mb-4">Ordering Tips</h3>
                  {[
                    { step: "01", title: "Browse our full menu", desc: "Explore all categories from coffee to BBQ platters." },
                    { step: "02", title: "Choose your platform", desc: "FoodPanda for delivery or call for pickup and large orders." },
                    { step: "03", title: "Track your order", desc: "Real-time tracking via FoodPanda app keeps you informed." },
                    { step: "04", title: "Enjoy Shamail at home", desc: "Every order packaged to preserve quality and presentation." },
                  ].map((step) => (
                    <div key={step.step} className="flex gap-4 items-start">
                      <span className="font-serif text-coffee-brown text-h4 font-light leading-none mt-1">{step.step}</span>
                      <div>
                        <div className="font-medium text-text-primary dark:text-warm-white text-small">{step.title}</div>
                        <div className="text-caption text-text-muted mt-0.5">{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* CTA */}
          <FadeIn className="text-center mt-16">
            <p className="text-body text-text-secondary dark:text-warm-white/60 mb-6">
              Prefer to browse the menu first?
            </p>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 bg-coffee-brown text-warm-white rounded-md font-medium hover:bg-coffee-light transition-colors tracking-wide"
            >
              View Full Menu
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
