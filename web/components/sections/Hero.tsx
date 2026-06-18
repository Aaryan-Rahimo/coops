"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS } from "@/lib/constants";

const badges = ["No Chemicals Used", "No Ladders Needed", "Spotless Guaranteed"];

const HERO_IMAGES = [
  { src: "/images/image2.webp", alt: "Coop's crew with pure water equipment" },
  { src: "/images/image7.webp", alt: "Team cleaning windows from a deck" },
  { src: "/images/image1.webp", alt: "Spotless windows on a lakeside home" },
  { src: "/images/image5.webp", alt: "Pure water pole reaching upper windows" },
  { src: "/images/image3.webp", alt: "Crew in front of a large brick home" },
  { src: "/images/image8.webp", alt: "Coop's student crew ready to clean" },
];

const SLIDE_INTERVAL_MS = 5000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HERO_IMAGES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-20"
    >
      {/* Cycling background images */}
      <div className="absolute inset-0" aria-hidden>
        <AnimatePresence mode="sync">
          <motion.div
            key={activeIndex}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            <Image
              src={HERO_IMAGES[activeIndex].src}
              alt=""
              fill
              priority={activeIndex === 0}
              className="object-cover"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Blue tint for readability */}
      <div className="absolute inset-0 bg-brand-blue/70" aria-hidden />

      {/* Water droplet texture overlay */}
      <div className="water-pattern water-pattern-hero absolute inset-0" aria-hidden />

      {/* Centered content */}
      <div className="container-max relative z-10 flex flex-col items-center text-center">
        <motion.p
          className="eyebrow text-brand-yellow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Eastern GTA&apos;s Chemical-Free Window Cleaners
        </motion.p>

        <motion.h1
          className="mt-4 max-w-4xl font-display text-5xl uppercase leading-[0.95] text-white sm:text-6xl lg:text-[72px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Crystal Clear Windows.
          <br />
          <span className="text-brand-yellow">Zero Chemicals.</span>
          <br />
          Zero Ladders.
        </motion.h1>

        <motion.p
          className="mt-6 max-w-[520px] text-lg text-white/85"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          We use 99.9% pure water and state-of-the-art purification technology
          to leave your windows spotless — guaranteed. Serving Pickering, Ajax,
          Whitby, Oshawa, Uxbridge, and the Eastern GTA.
        </motion.p>

        <motion.div
          className="mt-6 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {badges.map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-blue"
            >
              <span className="text-brand-yellow-dark">✓</span> {b}
            </span>
          ))}
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Link href="/quote" className="btn btn-primary">
            Get a Free Quote →
          </Link>
          <a href={BUSINESS.phoneHref} className="btn btn-ghost-white">
            Call Us Now: {BUSINESS.phone}
          </a>
        </motion.div>

        {/* Slide indicators */}
        <div className="mt-10 flex justify-center gap-2" aria-hidden>
          {HERO_IMAGES.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === activeIndex ? "w-6 bg-brand-yellow" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bouncing chevron */}
      <a
        href="#about"
        aria-label="Scroll to learn more"
        className="animate-chevron absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/80 lg:block"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
