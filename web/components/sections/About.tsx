import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";

const STATS = [
  { value: <>4-Stage</>, label: "Purification System" },
  { value: <CountUp end={99.9} decimals={1} suffix="%" />, label: "Pure Water" },
  { value: <><CountUp end={100} suffix="%" /></>, label: "Streak-Free Guarantee" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-24">
      <div className="container-max grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow text-brand-blue">About Coop&apos;s</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Family-Run. Student-Led. Spotless Results.
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/80">
            <p>
              Coop&apos;s Pro Window Cleaning was founded on a simple idea: every
              home deserves crystal-clear windows — without harsh chemicals,
              without rickety ladders, and without the worry.
            </p>
            <p>
              We&apos;re a family-run business with a mission that goes beyond clean
              glass. By employing and mentoring post-secondary students, we&apos;re
              teaching the next generation that hard work, integrity, and
              attention to detail are the foundation of any great career.
            </p>
            <p>
              Our 4-stage water purification system produces 99.9% pure water.
              When it dries, there&apos;s nothing left behind — no residue, no
              streaks, no chemicals. Just glass you can be proud of.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {STATS.map((s, i) => (
              <div key={i} className="rounded-xl bg-brand-blue p-5 text-center">
                <div className="font-display text-3xl text-brand-yellow lg:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-sm font-medium text-white/90">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <figure className="relative">
            <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
              <Image
                src="/images/image1.webp"
                alt="A lakeside home with spotless, streak-free windows cleaned using Coop's pure water system"
                width={900}
                height={675}
                className="h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
              Real Results
            </span>
            <figcaption className="mt-3 text-sm italic text-ink/60">
              &ldquo;Real results from our pure water system — no chemicals, no streaks.&rdquo;
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
