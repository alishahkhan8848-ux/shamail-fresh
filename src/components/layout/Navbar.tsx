"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Coffee, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Menu",
    href: "/menu",
    children: [
      { label: "Coffee", href: "/menu#coffee" },
      { label: "Tea", href: "/menu#tea" },
      { label: "Fast Food", href: "/menu#fast-food" },
      { label: "Pizza", href: "/menu#pizza" },
      { label: "Burgers", href: "/menu#burgers" },
      { label: "BBQ", href: "/menu#bbq" },
      { label: "Desserts", href: "/menu#desserts" },
      { label: "Shakes", href: "/menu#shakes" },
    ],
  },
  {
    label: "Order Online",
    href: "/order",
    children: [
      { label: "FoodPanda", href: "/order#foodpanda" },
      { label: "Pickup", href: "/order#pickup" },
      { label: "Delivery", href: "/order#delivery" },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
    children: [
      { label: "Food", href: "/gallery#food" },
      { label: "Interior", href: "/gallery#interior" },
      { label: "Events", href: "/gallery#events" },
      { label: "Customers", href: "/gallery#customers" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about#story" },
      { label: "Our Chef", href: "/about#chef" },
      { label: "Mission", href: "/about#mission" },
    ],
  },
  { label: "Reserve", href: "/reserve" },
  { label: "Reviews", href: "/reviews" },
  {
    label: "Events",
    href: "/events",
    children: [
      { label: "Live Music", href: "/events#live-music" },
      { label: "Deals", href: "/events#deals" },
      { label: "Special Nights", href: "/events#special-nights" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    children: [
      { label: "Map", href: "/contact#map" },
      { label: "Hours", href: "/contact#hours" },
      { label: "Phone", href: "/contact#phone" },
      { label: "Email", href: "/contact#email" },
    ],
  },
  { label: "FAQs", href: "/faqs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "glass shadow-luxury py-3" : "bg-transparent py-6"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-coffee-brown rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Coffee className="w-4 h-4 text-warm-white" />
            </div>
            <div>
              <span className="font-serif text-xl font-light tracking-widest text-text-primary dark:text-warm-white uppercase">
                Shamail
              </span>
              <span className="block text-[10px] tracking-[0.25em] text-coffee-brown uppercase -mt-1">
                Café & Grill
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 text-small font-medium tracking-wide transition-colors duration-200 rounded-md",
                    pathname === item.href
                      ? "text-coffee-brown"
                      : "text-text-secondary hover:text-text-primary dark:text-warm-white/70 dark:hover:text-warm-white"
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={cn(
                        "w-3 h-3 transition-transform duration-200",
                        activeDropdown === item.label && "rotate-180"
                      )}
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="absolute top-full left-0 mt-1 w-48 glass rounded-lg shadow-luxury-lg overflow-hidden"
                    >
                      {item.children.map((child, i) => (
                        <motion.div
                          key={child.label}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04 }}
                        >
                          <Link
                            href={child.href}
                            className="block px-4 py-2.5 text-small text-text-secondary hover:text-coffee-brown hover:bg-light-cream/50 dark:text-warm-white/70 dark:hover:text-warm-white transition-all duration-150"
                          >
                            {child.label}
                          </Link>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark(!dark)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-text-secondary dark:text-warm-white/70 hover:text-coffee-brown hover:bg-light-cream dark:hover:bg-espresso-light transition-all duration-200"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/reserve"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-coffee-brown text-warm-white text-small font-medium rounded-md hover:bg-coffee-light transition-colors duration-200 tracking-wide"
            >
              Reserve Table
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center text-text-primary dark:text-warm-white hover:bg-light-cream dark:hover:bg-espresso-light transition-all duration-200"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-0 z-40 bg-warm-white dark:bg-espresso pt-20 px-6 overflow-y-auto"
          >
            <div className="space-y-1 py-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="block py-3 text-h5 font-serif font-light text-text-primary dark:text-warm-white border-b border-border-soft dark:border-warm-white/10 hover:text-coffee-brown transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 py-1 space-y-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-1.5 text-small text-text-secondary dark:text-warm-white/60 hover:text-coffee-brown transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <div className="pt-6">
                <Link
                  href="/reserve"
                  className="block w-full text-center py-4 bg-coffee-brown text-warm-white font-medium rounded-lg tracking-wide hover:bg-coffee-light transition-colors"
                >
                  Reserve a Table
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
