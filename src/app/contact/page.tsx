"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Check, Instagram, Facebook, Twitter } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

const contactSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  subject: z.string().min(3, "Subject required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type ContactForm = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });
  const onSubmit = async () => { await new Promise(r => setTimeout(r, 1000)); setSubmitted(true); };

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-24 bg-espresso relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="https://images.unsplash.com/photo-1423347834838-5162bb452ca4?w=1920&q=80" alt="Contact" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">Get in Touch</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-4">
              We&apos;d Love to <span className="italic">Hear</span> from You
            </h1>
            <p className="text-body-lg text-warm-white/70 max-w-lg mx-auto">
              Questions, feedback, partnerships, or just want to say hello — we&apos;re here.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Info */}
            <div className="lg:col-span-2 space-y-10">
              <FadeIn direction="left">
                <h2 className="font-serif text-h2 font-light text-text-primary dark:text-warm-white mb-8">
                  Find Us
                </h2>
                <div className="space-y-6">
                  {[
                    { icon: MapPin, id: "map", label: "Address", value: "Plot 14, Main Boulevard\nSahiwal, Punjab, Pakistan", href: "https://maps.google.com" },
                    { icon: Phone, id: "phone", label: "Phone", value: "+92 300 123 4567", href: "tel:+923001234567" },
                    { icon: Mail, id: "email", label: "Email", value: "hello@shamailcafe.pk", href: "mailto:hello@shamailcafe.pk" },
                  ].map(({ icon: Icon, id, label, value, href }) => (
                    <div key={id} id={id} className="flex gap-4 items-start group">
                      <div className="w-10 h-10 rounded-full bg-coffee-brown/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-coffee-brown" />
                      </div>
                      <div>
                        <div className="text-caption tracking-widest uppercase text-text-muted mb-1">{label}</div>
                        <a href={href} target={id === "map" ? "_blank" : undefined} rel={id === "map" ? "noopener noreferrer" : undefined}
                          className="text-body text-text-primary dark:text-warm-white hover:text-coffee-brown transition-colors whitespace-pre-line">
                          {value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn direction="left" delay={0.1}>
                <div id="hours" className="p-6 rounded-lg bg-light-cream dark:bg-espresso-light border border-border-soft dark:border-warm-white/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-4 h-4 text-coffee-brown" />
                    <span className="text-caption tracking-widest uppercase text-text-muted">Opening Hours</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      ["Monday – Thursday", "10:00 AM – 11:00 PM"],
                      ["Friday – Saturday", "10:00 AM – 12:00 AM"],
                      ["Sunday", "11:00 AM – 10:00 PM"],
                    ].map(([day, hours]) => (
                      <div key={day} className="flex justify-between text-small">
                        <span className="text-text-secondary dark:text-warm-white/60">{day}</span>
                        <span className="font-medium text-text-primary dark:text-warm-white">{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
              <FadeIn direction="left" delay={0.2}>
                <div>
                  <p className="text-caption tracking-widest uppercase text-text-muted mb-4">Follow Us</p>
                  <div className="flex gap-3">
                    {[{ icon: Instagram, href: "#", label: "Instagram" }, { icon: Facebook, href: "#", label: "Facebook" }, { icon: Twitter, href: "#", label: "Twitter" }].map(({ icon: Icon, href, label }) => (
                      <motion.a key={label} href={href} aria-label={label} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                        className="w-10 h-10 rounded-full border border-border-soft dark:border-warm-white/10 flex items-center justify-center text-text-secondary dark:text-warm-white/50 hover:text-coffee-brown hover:border-coffee-brown transition-colors">
                        <Icon className="w-4 h-4" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="w-20 h-20 rounded-full bg-muted-olive flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-warm-white" />
                    </motion.div>
                    <h2 className="font-serif text-h2 font-light text-text-primary dark:text-warm-white mb-3">Message Sent!</h2>
                    <p className="text-body text-text-secondary dark:text-warm-white/60 mb-6">We&apos;ll get back to you within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="px-8 py-3 bg-coffee-brown text-warm-white rounded-md hover:bg-coffee-light transition-colors">
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <FadeIn direction="right">
                      <h2 className="font-serif text-h2 font-light text-text-primary dark:text-warm-white mb-8">Send a Message</h2>
                      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">Full Name *</label>
                            <input {...register("name")} placeholder="Your name"
                              className="w-full px-4 py-3 bg-light-cream dark:bg-espresso-light border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors" />
                            {errors.name && <p className="text-caption text-red-500 mt-1">{errors.name.message}</p>}
                          </div>
                          <div>
                            <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">Email Address *</label>
                            <input {...register("email")} type="email" placeholder="your@email.com"
                              className="w-full px-4 py-3 bg-light-cream dark:bg-espresso-light border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors" />
                            {errors.email && <p className="text-caption text-red-500 mt-1">{errors.email.message}</p>}
                          </div>
                        </div>
                        <div>
                          <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">Subject *</label>
                          <input {...register("subject")} placeholder="How can we help?"
                            className="w-full px-4 py-3 bg-light-cream dark:bg-espresso-light border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors" />
                          {errors.subject && <p className="text-caption text-red-500 mt-1">{errors.subject.message}</p>}
                        </div>
                        <div>
                          <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-1.5">Message *</label>
                          <textarea {...register("message")} rows={6} placeholder="Tell us more..."
                            className="w-full px-4 py-3 bg-light-cream dark:bg-espresso-light border border-border-soft dark:border-warm-white/10 rounded-lg text-body text-text-primary dark:text-warm-white placeholder:text-text-muted focus:outline-none focus:border-coffee-brown transition-colors resize-none" />
                          {errors.message && <p className="text-caption text-red-500 mt-1">{errors.message.message}</p>}
                        </div>
                        <div>
                          <label className="block text-small font-medium text-text-primary dark:text-warm-white mb-2">I&apos;m reaching out about</label>
                          <div className="flex flex-wrap gap-2">
                            {["General Inquiry", "Reservation", "Catering", "Feedback", "Partnership", "Careers"].map(tag => (
                              <span key={tag} className="px-3 py-1.5 text-small rounded-full border border-border-soft dark:border-warm-white/10 text-text-secondary dark:text-warm-white/50 cursor-pointer hover:border-coffee-brown hover:text-coffee-brown transition-colors">{tag}</span>
                            ))}
                          </div>
                        </div>
                        <motion.button type="submit" disabled={isSubmitting} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                          className="w-full py-4 bg-coffee-brown text-warm-white font-medium rounded-lg hover:bg-coffee-light transition-colors tracking-wide disabled:opacity-60">
                          {isSubmitting ? (
                            <span className="flex items-center justify-center gap-2">
                              <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                className="block w-4 h-4 border-2 border-warm-white/30 border-t-warm-white rounded-full" />
                              Sending...
                            </span>
                          ) : "Send Message"}
                        </motion.button>
                      </form>
                    </FadeIn>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section id="map" className="h-80 bg-light-cream dark:bg-espresso-light relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-10 h-10 text-coffee-brown mx-auto mb-3" />
            <p className="font-serif text-h4 text-text-primary dark:text-warm-white mb-1">Plot 14, Main Boulevard</p>
            <p className="text-body text-text-secondary dark:text-warm-white/60">Sahiwal, Punjab, Pakistan</p>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 bg-coffee-brown text-warm-white text-small rounded-md hover:bg-coffee-light transition-colors">
              Open in Google Maps
            </a>
          </div>
        </div>
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_50%,_#5B4636_0%,_transparent_70%)]" />
      </section>
    </>
  );
}
