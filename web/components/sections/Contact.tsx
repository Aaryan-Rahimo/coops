"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { BUSINESS } from "@/lib/constants";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please call us at " + BUSINESS.phone + ".");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

  return (
    <section id="contact" className="bg-brand-blue-light py-20 lg:py-24">
      <div className="container-max grid gap-12 lg:grid-cols-2">
        {/* Left: info */}
        <div>
          <p className="eyebrow text-brand-blue">Get in Touch</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Ready for Spotless Windows?
          </h2>
          <ul className="mt-8 space-y-4 text-[17px] text-ink/80">
            <li className="flex items-center gap-3">
              <span className="text-xl">📞</span>
              <a href={BUSINESS.phoneHref} className="font-semibold text-brand-blue hover:underline">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-xl">📧</span>
              <a href={BUSINESS.emailHref} className="hover:underline">
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-xl">📍</span>
              {BUSINESS.location}
            </li>
            <li className="flex items-center gap-3">
              <span className="text-xl">🕐</span>
              {BUSINESS.hours}
            </li>
          </ul>

          <div className="mt-10 rounded-2xl bg-brand-yellow p-7">
            <p className="font-heading text-xl font-bold text-ink">
              Want an instant price estimate?
            </p>
            <Link href="/quote" className="btn btn-blue mt-4">
              Generate a Free Quote →
            </Link>
          </div>
        </div>

        {/* Right: form */}
        <div className="rounded-2xl bg-white p-7 shadow-[var(--shadow-card)] sm:p-9">
          {status === "success" ? (
            <motion.div
              className="flex h-full flex-col items-center justify-center py-12 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
                ✓
              </div>
              <h3 className="mt-4 text-2xl font-bold text-brand-blue">Thanks!</h3>
              <p className="mt-2 text-ink/70">We&apos;ll be in touch within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-ink">
                  Full Name *
                </label>
                <input id="name" name="name" required className={inputClass} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">
                    Email Address *
                  </label>
                  <input id="email" name="email" type="email" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium text-ink">
                    Phone Number *
                  </label>
                  <input id="phone" name="phone" type="tel" required className={inputClass} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="city" className="mb-1 block text-sm font-medium text-ink">
                    City / Area *
                  </label>
                  <input id="city" name="city" required className={inputClass} />
                </div>
                <div>
                  <label htmlFor="propertyType" className="mb-1 block text-sm font-medium text-ink">
                    Property Type
                  </label>
                  <select id="propertyType" name="propertyType" className={inputClass}>
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Anything we should know about your property?"
                  className={inputClass}
                />
              </div>

              {status === "error" && (
                <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn btn-blue w-full disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
