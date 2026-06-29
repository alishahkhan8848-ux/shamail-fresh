"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Calendar, Clock, Users, User, Phone, Mail, MessageSquare } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const reserveSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address").optional().or(z.literal("")),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  guests: z.string().min(1, "Please select number of guests"),
  occasion: z.string().optional(),
  notes: z.string().optional(),
});

type ReserveForm = z.infer<typeof reserveSchema>;

const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

const occasions = [
  "Birthday", "Anniversary", "Business Lunch", "Family Dinner",
  "Date Night", "Graduation", "Other",
];

export default function ReservePage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ReserveForm>({ resolver: zodResolver(reserveSchema) });

  const onSubmit = async (data: ReserveForm) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log(data);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            alt="Reserve at Shamail"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-espresso/80" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">
              Reserve Your Spot
            </span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              Book Your<br />
              <span className="italic">Perfect Table</span>
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-lg mx-auto">
              Secure your seat at Sahiwal&apos;s finest café. 
              We recommend booking 24 hours in advance for weekend evenings.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="section-padding bg-light-cream dark:bg-espresso-light">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-muted-olive flex items-center justify-center mx-auto mb-6"
                >
                  <Check className="w-10 h-10 text-warm-white" />
                </motion.div>
                <h2 className="font-serif text-h2 font-light text-text-primary dark:text-warm-white mb-4">
                  Reservation Received!
                </h2>
                <p className="text-body text-text-secondary dark:text-warm-white/60 max-w-md mx-auto mb-6">
                  Thank you for choosing Shamail. We&apos;ve received your reservation 
                  and will confirm via SMS within 30 minutes.
                </p>
                <p className="text-small text-text-muted mb-8">
                  Questions? Call us at{" "}
                  <a href="tel:+923001234567" className="text-coffee-brown hover:underline">
                    +92 300 123 4567
                  </a>
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 bg-coffee-brown text-warm-white rounded-md font-medium hover:bg-coffee-light transition-colors"
                >
                  Make Another Reservation
                </button>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <FadeIn className="text-center mb-12">
                  <h2 className="font-serif text-h2 font-light text-text-primary dark:text-warm-white mb-3">
                    Fill in Your Details
                  </h2>
                  <p className="text-body text-text-secondary dark:text-warm-white/60">
                    All fields marked with * are required
                  </p>
                </FadeIn>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                        <User className="w-3.5 h-3.5 inline mr-1.5" />
                        Full Name *
                      </label>
                      <input
                        {...register("name")}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors"
                      />
                      {errors.name && (
                        <p className="text-caption text-red-500 mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                        <Phone className="w-3.5 h-3.5 inline mr-1.5" />
                        Phone Number *
                      </label>
                      <input
                        {...register("phone")}
                        placeholder="+92 300 000 0000"
                        className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-caption text-red-500 mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                      <Mail className="w-3.5 h-3.5 inline mr-1.5" />
                      Email Address (optional)
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors"
                    />
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                        <Calendar className="w-3.5 h-3.5 inline mr-1.5" />
                        Date *
                      </label>
                      <input
                        {...register("date")}
                        type="date"
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white focus:outline-none focus:border-coffee-brown transition-colors"
                      />
                      {errors.date && (
                        <p className="text-caption text-red-500 mt-1">{errors.date.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                        <Clock className="w-3.5 h-3.5 inline mr-1.5" />
                        Time *
                      </label>
                      <select
                        {...register("time")}
                        className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white focus:outline-none focus:border-coffee-brown transition-colors"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      {errors.time && (
                        <p className="text-caption text-red-500 mt-1">{errors.time.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                        <Users className="w-3.5 h-3.5 inline mr-1.5" />
                        Guests *
                      </label>
                      <select
                        {...register("guests")}
                        className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white focus:outline-none focus:border-coffee-brown transition-colors"
                      >
                        <option value="">Number of guests</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                          <option key={n} value={String(n)}>{n} {n === 1 ? "guest" : "guests"}</option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p className="text-caption text-red-500 mt-1">{errors.guests.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                      Occasion (optional)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {occasions.map((occ) => (
                        <label key={occ} className="cursor-pointer">
                          <input type="radio" {...register("occasion")} value={occ} className="sr-only" />
                          <span className="block px-4 py-2 rounded-full text-small border border-border-soft dark:border-warm-white/10 text-text-secondary dark:text-warm-white/60 hover:border-coffee-brown hover:text-coffee-brown transition-colors cursor-pointer has-[:checked]:bg-coffee-brown has-[:checked]:text-warm-white has-[:checked]:border-coffee-brown">
                            {occ}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">
                      <MessageSquare className="w-3.5 h-3.5 inline mr-1.5" />
                      Special Requests (optional)
                    </label>
                    <textarea
                      {...register("notes")}
                      rows={3}
                      placeholder="Allergies, dietary requirements, seating preferences, or anything we should know..."
                      className="w-full px-4 py-3 bg-warm-white dark:bg-espresso border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full py-4 bg-coffee-brown text-warm-white font-medium rounded-lg hover:bg-coffee-light transition-colors tracking-wide text-body disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                          className="block w-4 h-4 border-2 border-warm-white/30 border-t-warm-white rounded-full"
                        />
                        Confirming Reservation...
                      </span>
                    ) : (
                      "Confirm Reservation"
                    )}
                  </motion.button>

                  <p className="text-caption text-text-muted text-center">
                    By reserving, you agree to our cancellation policy. Please cancel at least 2 hours in advance.
                  </p>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Info cards */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Cancellation Policy",
                text: "We request cancellations at least 2 hours before your reservation time. Last-minute cancellations may affect future booking priority.",
              },
              {
                title: "Large Groups",
                text: "For parties of 10 or more, please call us directly at +92 300 123 4567. We offer customized menus and private dining arrangements.",
              },
              {
                title: "Private Events",
                text: "Looking to host a private event? Our team can curate a bespoke dining experience for birthdays, corporate events, and more.",
              },
            ].map((card, i) => (
              <FadeIn key={card.title} delay={i * 0.12}>
                <div className="p-8 rounded-lg border border-border-soft dark:border-warm-white/10 bg-warm-white dark:bg-espresso-light h-full">
                  <h3 className="font-serif text-h5 text-text-primary dark:text-warm-white mb-3">{card.title}</h3>
                  <p className="text-small text-text-secondary dark:text-warm-white/60 leading-relaxed">{card.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
