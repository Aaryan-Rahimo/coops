"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  calculateQuote,
  discountLabel,
  generateReference,
  WASH_RATES,
  type WashType,
} from "@/lib/quoteCalculator";
import { generateQuotePdf } from "@/lib/generateQuotePdf";
import CountUp from "@/components/ui/CountUp";

const PROPERTY_TYPES = [
  { id: "detached", icon: "🏠", label: "Detached Home", sub: "Single-family residential" },
  { id: "semi", icon: "🏘️", label: "Semi / Townhouse", sub: "Attached residential unit" },
  { id: "commercial", icon: "🏢", label: "Commercial / Office", sub: "Storefront or office building" },
  { id: "newbuild", icon: "🏗️", label: "New Build", sub: "Recently built / post-construction" },
  { id: "condo", icon: "🏢", label: "Condo / Apartment", sub: "Multi-unit residential" },
  { id: "other", icon: "🔲", label: "Other", sub: "Something else" },
];

const STEP_NAMES = [
  "Property Type",
  "Number of Units",
  "Wash Type",
  "Square Footage",
  "Your Quote",
  "Your Details",
];

type Contact = {
  name: string;
  email: string;
  phone: string;
  address: string;
  bestTime: string;
};

export default function QuoteWizard() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  const [propertyType, setPropertyType] = useState<string>("");
  const [units, setUnits] = useState(1);
  const [washType, setWashType] = useState<WashType | "">("");
  const [sliderValue, setSliderValue] = useState(1500);
  const [sqftLow, setSqftLow] = useState(1350);
  const [sqftHigh, setSqftHigh] = useState(1650);

  const [contact, setContact] = useState<Contact>({
    name: "",
    email: "",
    phone: "",
    address: "",
    bestTime: "Morning 8am–12pm",
  });
  const [reference] = useState(generateReference);
  const [submitting, setSubmitting] = useState(false);

  const propertyLabel =
    PROPERTY_TYPES.find((p) => p.id === propertyType)?.label ?? "";

  const quote = useMemo(() => {
    if (!washType) return { low: 0, high: 0 };
    return calculateQuote({ units, washType, sqftLow, sqftHigh });
  }, [units, washType, sqftLow, sqftHigh]);

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const onSlider = (v: number) => {
    setSliderValue(v);
    setSqftLow(Math.round((v * 0.9) / 50) * 50);
    setSqftHigh(Math.round((v * 1.1) / 50) * 50);
  };

  const progress = (Math.min(step, 6) / 6) * 100;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const washLabel = washType ? WASH_RATES[washType].label : "";
    const rate = washType ? WASH_RATES[washType] : null;
    const payload = {
      ...contact,
      reference,
      propertyType: propertyLabel,
      units,
      washType: washLabel,
      sqftLow,
      sqftHigh,
      discount: discountLabel(units),
      quoteLow: quote.low,
      quoteHigh: quote.high,
    };

    try {
      await fetch("/api/quote-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Non-blocking: still deliver the PDF even if email fails.
    }

    generateQuotePdf({
      ...payload,
      unitRate: rate ? `$${rate.low.toFixed(2)}–$${rate.high.toFixed(2)}/sqft` : "—",
    });

    setSubmitting(false);
    go(7);
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  const tile =
    "flex flex-col items-start rounded-xl border-2 p-5 text-left transition-all cursor-pointer";
  const tileOn = "border-brand-yellow bg-[#FFFDE8]";
  const tileOff = "border-black/10 bg-white hover:border-brand-blue/40";
  const inputClass =
    "w-full rounded-lg border border-black/15 px-4 py-3 text-[15px] outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

  return (
    <div className="w-full max-w-[640px] rounded-2xl bg-white p-6 shadow-[0_8px_48px_rgba(0,0,0,0.2)] sm:p-10">
      {/* Progress bar */}
      {step <= 6 && (
        <div className="mb-8">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-blue-light">
            <div
              className="h-full rounded-full bg-brand-yellow transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-sm font-medium text-ink/60">
            Step {step} of 6 — {STEP_NAMES[step - 1]}
          </p>
        </div>
      )}

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={step}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {/* STEP 1 — Property type */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-ink">
                What type of property are you cleaning?
              </h2>
              <p className="mt-1 text-ink/60">
                Select the option that best describes your property.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROPERTY_TYPES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPropertyType(p.id)}
                    className={`${tile} ${propertyType === p.id ? tileOn : tileOff} relative`}
                  >
                    {propertyType === p.id && (
                      <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-brand-yellow text-sm text-ink">
                        ✓
                      </span>
                    )}
                    <span className="text-3xl">{p.icon}</span>
                    <span className="mt-2 font-bold text-ink">{p.label}</span>
                    <span className="text-sm text-ink/55">{p.sub}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!propertyType}
                onClick={() => go(2)}
                className="btn btn-primary mt-8 w-full disabled:opacity-40"
              >
                Continue →
              </button>
            </div>
          )}

          {/* STEP 2 — Units */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-ink">
                How many units or properties are you booking?
              </h2>
              <p className="mt-1 text-ink/60">More units = bigger savings.</p>

              <div className="mt-8 flex items-center justify-center gap-6">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() => setUnits((u) => Math.max(1, u - 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue-light text-2xl font-bold text-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  −
                </button>
                <span className="w-20 text-center font-display text-5xl text-brand-blue">
                  {units}
                </span>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => setUnits((u) => Math.min(50, u + 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue-light text-2xl font-bold text-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  +
                </button>
              </div>

              {units >= 3 && (
                <p className="mx-auto mt-6 w-fit rounded-full bg-brand-yellow px-4 py-2 text-sm font-bold text-ink">
                  🎉 You qualify for {units >= 5 ? "25%" : "15%"} OFF!
                </p>
              )}

              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => go(1)} className="btn btn-outline flex-1">
                  ← Back
                </button>
                <button type="button" onClick={() => go(3)} className="btn btn-primary flex-1">
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 — Wash type */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-ink">What level of clean do you need?</h2>
              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() => setWashType("light")}
                  className={`${tile} w-full ${washType === "light" ? tileOn : tileOff}`}
                >
                  <span className="text-3xl">💧</span>
                  <span className="mt-2 font-bold text-ink">Light Wash</span>
                  <span className="text-sm text-ink/60">
                    Standard exterior clean with pure water. Ideal for regular maintenance or
                    lightly soiled windows.
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setWashType("deep")}
                  className={`${tile} w-full ${washType === "deep" ? tileOn : tileOff}`}
                >
                  <span className="text-3xl">🔥</span>
                  <span className="mt-2 font-bold text-ink">Deep Wash</span>
                  <span className="text-sm text-ink/60">
                    Intensive multi-pass clean for heavily soiled, post-construction, or neglected
                    windows. Includes screen cleaning.
                  </span>
                </button>
              </div>
              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => go(2)} className="btn btn-outline flex-1">
                  ← Back
                </button>
                <button
                  type="button"
                  disabled={!washType}
                  onClick={() => go(4)}
                  className="btn btn-primary flex-1 disabled:opacity-40"
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 — Footage */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-ink">
                What&apos;s the approximate total square footage?
              </h2>
              <p className="mt-1 text-ink/60">
                Total combined floor area of all properties. A rough estimate is fine.
              </p>

              <div className="mt-8">
                <div className="mb-2 text-center font-display text-3xl text-brand-blue">
                  ~{sliderValue.toLocaleString()} sqft
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={250}
                  value={sliderValue}
                  onChange={(e) => onSlider(Number(e.target.value))}
                  className="w-full accent-brand-blue"
                />
                <div className="mt-2 flex justify-between text-[11px] text-ink/50">
                  <span>Small&nbsp;(&lt;1,500)</span>
                  <span>Average&nbsp;(1,500–3,000)</span>
                  <span>Large&nbsp;(3,000+)</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <label className="text-sm font-medium text-ink">
                  From (sqft)
                  <input
                    type="number"
                    value={sqftLow}
                    onChange={(e) => setSqftLow(Number(e.target.value))}
                    className={`${inputClass} mt-1`}
                  />
                </label>
                <label className="text-sm font-medium text-ink">
                  To (sqft)
                  <input
                    type="number"
                    value={sqftHigh}
                    onChange={(e) => setSqftHigh(Number(e.target.value))}
                    className={`${inputClass} mt-1`}
                  />
                </label>
              </div>

              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => go(3)} className="btn btn-outline flex-1">
                  ← Back
                </button>
                <button type="button" onClick={() => go(5)} className="btn btn-primary flex-1">
                  Generate My Quote →
                </button>
              </div>
            </div>
          )}

          {/* STEP 5 — Quote result */}
          {step === 5 && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-ink">Your Estimated Quote</h2>
              <div className="mt-6 font-display text-5xl text-brand-blue sm:text-6xl">
                $<CountUp end={quote.low} /> — $<CountUp end={quote.high} />
              </div>
              <p className="mt-2 text-sm text-ink/55">Estimated range based on your selections</p>

              <details className="mt-6 rounded-xl bg-brand-blue-light p-5 text-left">
                <summary className="cursor-pointer font-semibold text-brand-blue">
                  See Breakdown
                </summary>
                <dl className="mt-4 space-y-2 text-sm text-ink/80">
                  <Row k="Property Type" v={propertyLabel} />
                  <Row k="Number of Units" v={String(units)} />
                  <Row k="Wash Type" v={washType ? WASH_RATES[washType].label : "—"} />
                  <Row k="Sq Footage" v={`${sqftLow} – ${sqftHigh} sqft`} />
                  <Row k="Discount" v={discountLabel(units)} />
                  <Row k="Estimated Total" v={`$${quote.low} – $${quote.high}`} />
                </dl>
              </details>

              <p className="mt-4 text-xs text-ink/50">
                *This is an estimate only. Final pricing may vary based on property condition,
                number of windows, and access requirements. Contact us for a confirmed quote.
              </p>

              <div className="mt-6 space-y-3">
                <button type="button" onClick={() => go(6)} className="btn btn-blue w-full">
                  Download PDF Quote →
                </button>
                <a href="tel:2893856658" className="btn btn-primary w-full">
                  Get a Confirmed Quote — Call 289-385-6658
                </a>
                <button type="button" onClick={() => go(4)} className="btn btn-outline w-full">
                  ← Adjust Selections
                </button>
              </div>
            </div>
          )}

          {/* STEP 6 — Details */}
          {step === 6 && (
            <form onSubmit={handleSubmit}>
              <h2 className="text-2xl font-bold text-ink">
                Almost there — where should we send your quote?
              </h2>
              <p className="mt-1 text-ink/60">
                Fill in your details to download your personalised PDF quote. We may follow up
                within 24 hours.
              </p>

              <div className="mt-6 space-y-4">
                <Field label="Full Name *" id="name">
                  <input
                    id="name"
                    required
                    value={contact.name}
                    onChange={(e) => setContact({ ...contact, name: e.target.value })}
                    className={inputClass}
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Email Address *" id="email">
                    <input
                      id="email"
                      type="email"
                      required
                      value={contact.email}
                      onChange={(e) => setContact({ ...contact, email: e.target.value })}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Phone Number *" id="phone">
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={contact.phone}
                      onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                      className={inputClass}
                    />
                  </Field>
                </div>
                <Field label="Address / City *" id="address">
                  <input
                    id="address"
                    required
                    placeholder="123 Main St, Pickering, ON"
                    value={contact.address}
                    onChange={(e) => setContact({ ...contact, address: e.target.value })}
                    className={inputClass}
                  />
                </Field>
                <Field label="Best time to reach you" id="bestTime">
                  <select
                    id="bestTime"
                    value={contact.bestTime}
                    onChange={(e) => setContact({ ...contact, bestTime: e.target.value })}
                    className={inputClass}
                  >
                    <option>Morning 8am–12pm</option>
                    <option>Afternoon 12pm–4pm</option>
                    <option>Evening 4pm–7pm</option>
                  </select>
                </Field>
              </div>

              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => go(5)} className="btn btn-outline flex-1">
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary flex-[2] disabled:opacity-50"
                >
                  {submitting ? "Preparing…" : "Download My PDF Quote →"}
                </button>
              </div>
            </form>
          )}

          {/* STEP 7 — Success */}
          {step === 7 && (
            <div className="py-6 text-center">
              <motion.div
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
              >
                <span className="text-4xl text-green-600">✓</span>
              </motion.div>
              <h2 className="mt-6 text-3xl font-bold text-brand-blue">Your Quote is Ready!</h2>
              <p className="mx-auto mt-3 max-w-md text-ink/70">
                Your estimated quote PDF has been downloaded. Our team will reach out within 24
                hours to confirm your booking.
              </p>
              <div className="mx-auto mt-8 max-w-sm space-y-3">
                <a href="tel:2893856658" className="btn btn-primary w-full">
                  Book Now — Call 289-385-6658
                </a>
                <Link href="/" className="btn btn-outline w-full">
                  Return to Homepage
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-ink/55">{k}</dt>
      <dd className="font-medium text-ink">{v}</dd>
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
