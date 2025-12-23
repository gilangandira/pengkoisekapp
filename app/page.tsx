"use client";

import Image from "next/image";
import Link from "next/link";
import { MoveRight, MapPin, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

// Reusable Animation Wrapper
const FadeIn = ({ children, className, id }: { children: React.ReactNode, className?: string, id?: string }) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <div className="min-h-screen font-sans text-neutral-800 bg-white selection:bg-orange-500/30">

      {/* Navigation (Transparent) */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 text-white/90">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xl font-bold tracking-widest uppercase"
        >
          Peng Koi Sek
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex space-x-8 text-sm font-medium tracking-wide"
        >
          <Link href="#about" className="hover:text-orange-400 transition-colors">WELCOME</Link>
          <Link href="#product" className="hover:text-orange-400 transition-colors">SPECIALTIES</Link>
          <Link href="#reviews" className="hover:text-orange-400 transition-colors">REVIEWS</Link>
          <Link href="#contact" className="hover:text-orange-400 transition-colors">CONTACT</Link>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg.jpg"
            fill
            alt="Peng Koi Sek Grilled Wings"
            className="object-cover"
            priority
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center space-y-6 px-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-script text-orange-500 drop-shadow-lg font-serif italic"
          >
            Taste the Authentic
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-extrabold text-white tracking-tight uppercase"
          >
            PENG KOI SEK
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-xl text-neutral-200 tracker-wide max-w-2xl mx-auto font-light"
          >
            Juicy, flavorful, and burned from the heart.
          </motion.p>
        </div>
      </header>

      {/* About Section */}
      <FadeIn id="about" className="py-20 md:py-32 px-6 md:px-12 bg-white text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2">
            <h3 className="text-3xl md:text-5xl font-serif italic text-orange-600">Discover</h3>
            <h2 className="text-4xl md:text-6xl font-black text-neutral-900 uppercase tracking-tighter">
              Our Story
            </h2>
          </div>

          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-red-600 mx-auto" />

          <p className="text-lg md:text-xl text-neutral-600 leading-relaxed font-light">
            <span className="font-semibold text-orange-600">Peng Koi Sek</span> is a local culinary brand with a simple mission: to serve authentic, juicy, and flavorful grilled chicken wings. We believe great taste begins with passion — from the fire that roasts our wings to the precision of every seasoning.
          </p>

          <div className="grid md:grid-cols-3 gap-8 pt-12">
            {/* Features */}
            <div className="space-y-4 p-6 rounded-xl hover:bg-orange-50 transition-colors duration-300">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-600">🔥</div>
              <h4 className="text-xl font-bold text-neutral-900">Passion & Fire</h4>
              <p className="text-neutral-500 text-sm">"Burning from the heart" is not just a slogan — it's the core value.</p>
            </div>
            <div className="space-y-4 p-6 rounded-xl hover:bg-orange-50 transition-colors duration-300">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto text-orange-600">🍗</div>
              <h4 className="text-xl font-bold text-neutral-900">Authentic Taste</h4>
              <p className="text-neutral-500 text-sm">Charcoal-grilled wings, marinated with signature seasoning.</p>
            </div>
            <div className="space-y-4 p-6 rounded-xl hover:bg-orange-50 transition-colors duration-300">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600">🌏</div>
              <h4 className="text-xl font-bold text-neutral-900">Global Vision</h4>
              <p className="text-neutral-500 text-sm">Ready to take the next step — bringing local flavors to the world.</p>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Product Highlight */}
      <FadeIn id="product" className="py-20 bg-neutral-50">
        <div className="max-w-6x2 mx-auto px-7 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-112 w-full rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src="/bg.jpg"
              fill
              alt="Peng Koi Sek Wings"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <div className="text-orange-400 font-bold mb-1 uppercase tracking-wider text-sm">Signature Dish</div>
              <h3 className="text-3xl font-bold">Charcoal Grilled Wings</h3>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-neutral-900">
              Simplicity is <span className="text-red-600">Power</span>
            </h2>
            <p className="text-neutral-600 text-lg leading-relaxed">
              Our signature product is charcoal-grilled chicken wings, marinated with our signature seasoning to create a bold, authentic taste. Each wing is carefully grilled — <span className="italic text-neutral-900">crispy on the outside, juicy on the inside</span>.
            </p>

            <div className="space-y-6">
              {/* List of 4 items */}
              {[
                { id: 1, title: "Taste & Quality", desc: "Maintaining consistency in every wing we serve." },
                { id: 2, title: "Modern Innovation", desc: "Developing modern menus while staying true to local roots." },
                { id: 3, title: "Memorable Experience", desc: "Create memorable dining experiences — from service and branding to presentation." },
                { id: 4, title: "Global Spirit", desc: "Bring the Indonesian spirit to the world." }
              ].map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold">{item.id}</span>
                  <div>
                    <h4 className="font-bold text-neutral-900">{item.title}</h4>
                    <p className="text-neutral-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>


      {/* Reviews Section */}
      <FadeIn id="reviews" className="py-20 md:py-32 px-6 md:px-12 bg-white text-center">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-serif italic text-orange-600">What They Say</h3>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-900 uppercase tracking-tighter">
              Customer Reviews
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                name: "Danny",
                review: "the chicken wings are nicely cooked and tasted very good.",
                date: "4 Apr 2025"
              },
              {
                name: "Crystal",
                review: "Chicken Wing is yummy tasty and juicy.. Packing is well packed and even give gloves. Next time come batam will order again! Keep up the good food and maintain this standard! 👍👍",
                date: "22 Sep 2025"
              },
              {
                name: "Dave",
                review: "Fantastic charcoal taste of every parts of the wings! Will definitely order again!",
                date: "4 Jul 2025"
              }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-neutral-50 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-neutral-100 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex gap-1 text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-neutral-600 italic leading-relaxed">"{item.review}"</p>
                </div>
                <div className="pt-6 mt-6 border-t border-neutral-200">
                  <div className="font-bold text-neutral-900">{item.name}</div>
                  <div className="text-xs text-neutral-400">{item.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Vision */}
      <FadeIn className="py-20 bg-orange-600 text-white text-center px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold">Our Vision</h2>
          <p className="text-xl md:text-2xl font-light opacity-90 leading-relaxed">
            "To become a globally recognized Indonesian food brand through authentic flavors, continuous innovation, and heartfelt customer experience."
          </p>
        </div>
      </FadeIn>

      {/* Address / Footer */}
      <footer id="contact" className="bg-neutral-900 text-white pt-20 pb-10">
        <FadeIn className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold uppercase tracking-widest text-orange-500">Peng Koi Sek</h2>
            <p className="text-neutral-400 max-w-sm">
              Bringing the authentic taste of local flavors to the global stage. Burn it from the heart.
            </p>
            <div className="flex gap-4">
              {["IG", "FB", "WA"].map((social) => (
                <div key={social} className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-orange-600 hover:text-white transition-colors cursor-pointer">{social}</div>
              ))}
            </div>
          </div>

          <div className="space-y-6 md:text-right">
            <h3 className="text-xl font-bold">Visit Us</h3>
            <div className="space-y-2 text-neutral-400">
              <p className="flex md:justify-end items-center gap-2">
                <MapPin className="w-4 h-4 text-orange-500" /> Love168FoodCourt, Kios no.14
              </p>
              <p>Kampung Seraya, Batu Ampar</p>
              <p>Batam, Kepulauan Riau, 29454</p>
            </div>
            <a
              href="https://maps.google.com/?q=Love168FoodCourt,Batam"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors"
            >
              Get Directions <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>

        <div className="border-t border-white/10 pt-8 text-center text-neutral-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Peng Koi Sek Original. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
