"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Award, Heart, Leaf, Users } from "lucide-react";
import FadeIn from "@/components/animations/FadeIn";

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay, duration: 0.6 }} className="text-center">
      <div className="font-serif text-[56px] font-light text-coffee-brown leading-none mb-2">{value}</div>
      <div className="text-caption tracking-widest uppercase text-text-secondary dark:text-warm-white/50">{label}</div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920&q=80" alt="About Shamail" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 to-espresso/50" />
        </div>
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
          <FadeIn className="max-w-2xl">
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-4">Our Story</span>
            <h1 className="font-serif text-display font-light text-warm-white mb-6 leading-tight">
              More Than a Café.<br />
              <span className="italic">A Movement.</span>
            </h1>
            <p className="text-body-lg text-warm-white/70 leading-relaxed">
              Shamail Café was born from a dream to bring genuine luxury to Sahiwal — 
              not as an import, but as something proudly local and world-class at once.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-b border-border-soft dark:border-warm-white/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCard value="2022" label="Year Founded" delay={0} />
            <StatCard value="50K+" label="Happy Guests" delay={0.1} />
            <StatCard value="4.9★" label="Google Rating" delay={0.2} />
            <StatCard value="200+" label="Menu Items" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="left">
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-luxury-lg img-reveal">
                <Image src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80" alt="Shamail Café Story" fill className="object-cover" />
              </div>
            </FadeIn>
            <FadeIn direction="right">
              <span className="block text-caption tracking-[0.3em] uppercase text-coffee-brown mb-4">How It Began</span>
              <h2 className="font-serif text-h1 font-light text-text-primary dark:text-warm-white mb-6 leading-tight">
                A dream built one cup at a time
              </h2>
              <div className="space-y-4 text-body text-text-secondary dark:text-warm-white/70 leading-relaxed">
                <p>
                  Shamail Café opened its doors in 2022 with a single conviction: the people of Sahiwal 
                  deserve world-class coffee and food without travelling to Lahore or Karachi to find it.
                </p>
                <p>
                  Our founder, inspired by years of visiting specialty cafés across Pakistan and abroad, 
                  returned home with a vision. He assembled a team of passionate baristas, trained chefs, 
                  and hospitality professionals who shared one goal — to make every guest feel like they 
                  arrived somewhere special.
                </p>
                <p>
                  We source our coffee from the finest single-origin farms. Our BBQ is cooked over real 
                  charcoal. Our desserts are made in-house every morning. Nothing is compromised. 
                  Nothing is outsourced. Everything is Shamail.
                </p>
              </div>
              <Link href="/menu" className="group mt-8 flex items-center gap-2 text-coffee-brown font-medium animated-underline w-fit">
                Explore our menu <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-light-cream dark:bg-espresso-light">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <FadeIn className="text-center mb-16">
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-brown mb-4">What Drives Us</span>
            <h2 className="font-serif text-h1 font-light text-text-primary dark:text-warm-white">
              Values at Our <span className="italic">Core</span>
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: "Made with Love", desc: "Every item is prepared by people who genuinely care about what they serve. If we wouldn't serve it to our family, we don't serve it at all." },
              { icon: Award, title: "Uncompromising Quality", desc: "Single-origin coffee, fresh ingredients daily, real charcoal BBQ. Quality is not a feature — it's the foundation." },
              { icon: Leaf, title: "Locally Rooted", desc: "We're proud to be from Sahiwal. We employ locally, source locally where possible, and celebrate our city with every cup." },
              { icon: Users, title: "Community First", desc: "From student discounts to community events, Shamail is a space for everyone. We believe great food should bring people together." },
            ].map((val, i) => (
              <FadeIn key={val.title} delay={i * 0.1}>
                <div className="bg-warm-white dark:bg-espresso p-8 rounded-lg h-full border border-border-soft dark:border-warm-white/5">
                  <div className="w-12 h-12 rounded-full bg-coffee-brown/10 flex items-center justify-center mb-5">
                    <val.icon className="w-5 h-5 text-coffee-brown" />
                  </div>
                  <h3 className="font-serif text-h5 text-text-primary dark:text-warm-white mb-3">{val.title}</h3>
                  <p className="text-small text-text-secondary dark:text-warm-white/60 leading-relaxed">{val.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section id="chef" className="section-padding">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <FadeIn direction="left" className="order-2 lg:order-1">
              <span className="block text-caption tracking-[0.3em] uppercase text-coffee-brown mb-4">Our Chef</span>
              <h2 className="font-serif text-h1 font-light text-text-primary dark:text-warm-white mb-6 leading-tight">
                Chef Ahmed — <span className="italic">The Heart</span><br />of the Kitchen
              </h2>
              <div className="space-y-4 text-body text-text-secondary dark:text-warm-white/70 leading-relaxed">
                <p>
                  With over 15 years of culinary experience spanning Lahore, Dubai, and London, 
                  Chef Ahmed brings a global perspective grounded in Pakistani tradition. 
                  His BBQ techniques are legendary in Sahiwal.
                </p>
                <p>
                  "I cook the way my grandmother taught me — with patience, respect for ingredients, 
                  and the belief that feeding someone is an act of love," Chef Ahmed says. 
                  "At Shamail, every plate carries that intention."
                </p>
              </div>
              <div className="mt-8 flex gap-8">
                <div><div className="font-serif text-h3 text-coffee-brown">15+</div><div className="text-caption text-text-muted uppercase tracking-widest">Years Experience</div></div>
                <div><div className="font-serif text-h3 text-coffee-brown">3</div><div className="text-caption text-text-muted uppercase tracking-widest">Cities Trained In</div></div>
                <div><div className="font-serif text-h3 text-coffee-brown">200+</div><div className="text-caption text-text-muted uppercase tracking-widest">Recipes Created</div></div>
              </div>
            </FadeIn>
            <FadeIn direction="right" className="order-1 lg:order-2">
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-luxury-lg img-reveal">
                <Image src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80" alt="Chef Ahmed" fill className="object-cover" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="section-padding bg-espresso relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80" alt="bg" fill className="object-cover" />
        </div>
        <div className="relative z-10 max-w-[900px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <span className="block text-caption tracking-[0.3em] uppercase text-coffee-light mb-6">Our Mission</span>
            <h2 className="font-serif text-display font-light text-warm-white mb-8 leading-tight">
              &ldquo;To make every single<br />
              guest feel like the most<br />
              <span className="italic">important person</span><br />
              in the room.&rdquo;
            </h2>
            <p className="text-body-lg text-warm-white/60 mb-10 max-w-xl mx-auto">
              That&apos;s it. That&apos;s our mission. Everything else — the quality, the ambiance, 
              the service — exists to serve that one purpose.
            </p>
            <Link href="/reserve" className="inline-flex items-center gap-2 px-10 py-4 bg-coffee-brown text-warm-white rounded-md font-medium hover:bg-coffee-light transition-colors tracking-wide">
              Experience It Yourself
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
