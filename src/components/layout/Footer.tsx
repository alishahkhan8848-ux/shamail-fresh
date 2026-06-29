"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

const footerLinks = {
  Explore: [
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Events", href: "/events" },
    { label: "About Us", href: "/about" },
  ],
  Services: [
    { label: "Reserve Table", href: "/reserve" },
    { label: "Order Online", href: "/order" },
    { label: "FoodPanda", href: "/order#foodpanda" },
    { label: "Delivery", href: "/order#delivery" },
  ],
  Info: [
    { label: "Contact", href: "/contact" },
    { label: "Reviews", href: "/reviews" },
    { label: "FAQs", href: "/faqs" },
    { label: "Careers", href: "/contact#careers" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-espresso text-warm-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Top section */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 border-b border-warm-white/10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-coffee-brown rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                <Coffee className="w-4 h-4 text-warm-white" />
              </div>
              <div>
                <span className="font-serif text-xl font-light tracking-widest uppercase">Shamail</span>
                <span className="block text-[10px] tracking-[0.25em] text-coffee-light uppercase -mt-1">Café & Grill</span>
              </div>
            </Link>
            <p className="text-warm-white/60 text-body leading-relaxed max-w-sm mb-8">
              Where every cup tells a story. Sahiwal&apos;s premium café experience, 
              crafted with intention and served with warmth since 2022.
            </p>
            {/* Newsletter */}
            <div>
              <p className="text-caption tracking-widest uppercase text-warm-white/40 mb-3">Stay in the loop</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-warm-white/10 border border-warm-white/10 rounded-md px-4 py-2.5 text-small text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-coffee-brown transition-colors"
                />
                <button className="px-5 py-2.5 bg-coffee-brown text-warm-white text-small rounded-md hover:bg-coffee-light transition-colors whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-caption tracking-widest uppercase text-warm-white/40 mb-5">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-small text-warm-white/60 hover:text-warm-white transition-colors animated-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-caption tracking-widest uppercase text-warm-white/40 mb-5">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-coffee-light mt-0.5 flex-shrink-0" />
                <span className="text-small text-warm-white/60">Plot 14, Main Boulevard, Sahiwal, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-coffee-light flex-shrink-0" />
                <a href="tel:+923001234567" className="text-small text-warm-white/60 hover:text-warm-white transition-colors">
                  +92 300 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-coffee-light flex-shrink-0" />
                <a href="mailto:hello@shamailcafe.pk" className="text-small text-warm-white/60 hover:text-warm-white transition-colors">
                  hello@shamailcafe.pk
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-coffee-light mt-0.5 flex-shrink-0" />
                <span className="text-small text-warm-white/60">Mon–Thu: 10AM–11PM<br />Fri–Sat: 10AM–12AM<br />Sun: 11AM–10PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-caption text-warm-white/30">
            © {new Date().getFullYear()} Shamail Café & Grill. All rights reserved. Sahiwal, Pakistan.
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: Instagram, href: "#", label: "Instagram" },
              { icon: Facebook, href: "#", label: "Facebook" },
              { icon: Twitter, href: "#", label: "Twitter" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-full border border-warm-white/10 flex items-center justify-center text-warm-white/40 hover:text-warm-white hover:border-warm-white/30 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
