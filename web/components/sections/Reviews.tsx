"use client";

import { useEffect, useRef, useState } from "react";
import { MAP_CONFIG, REVIEWS } from "@/lib/constants";

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % REVIEWS.length);
    }, 5000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="reviews" className="bg-brand-blue py-20 lg:py-24">
      <div className="container-max">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-brand-yellow">What Clients Say</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Trusted by Durham Region Homeowners
          </h2>
        </div>

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {REVIEWS.map((review) => (
                <div key={review.name} className="w-full shrink-0 px-2">
                  <figure className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-xl">
                    <div className="text-xl text-brand-yellow">★★★★★</div>
                    <blockquote className="mt-4 text-[17px] italic leading-relaxed text-ink/80">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-5">
                      <span className="block font-heading font-bold text-brand-blue">
                        {review.name}
                      </span>
                      <span className="text-sm text-ink/50">{review.location}</span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Previous review"
            onClick={() => go(-1)}
            className="absolute -left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-blue shadow-lg hover:bg-brand-blue-light lg:-left-6"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => go(1)}
            className="absolute -right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-blue shadow-lg hover:bg-brand-blue-light lg:-right-6"
          >
            ›
          </button>

          <div className="mt-6 flex justify-center gap-2">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-6 bg-brand-yellow" : "w-2.5 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={MAP_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 text-sm font-semibold text-ink"
          >
            ⭐ 5.0 on Google
          </a>
        </div>
      </div>
    </section>
  );
}
