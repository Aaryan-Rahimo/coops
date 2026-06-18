import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const PLANS = [
  {
    title: "Light Wash",
    badge: null,
    detail: "Pure water exterior clean. Perfect for regular maintenance.",
    featured: false,
    highlight: "Starting point",
  },
  {
    title: "3-Home Bundle",
    badge: "15% OFF 3 HOMES",
    detail: "Book 3 properties and save 15%. Perfect for landlords.",
    featured: true,
    highlight: "Most Popular",
  },
  {
    title: "5-Home Bundle",
    badge: "25% OFF 5 HOMES",
    detail: "Book 5 properties and save 25%. Best value for property managers.",
    featured: false,
    highlight: "Best Value",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-20 lg:py-24">
      <div className="container-max">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-brand-blue">Simple Pricing</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Deals that Save You More
          </h2>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.title} delay={i * 0.1}>
              <div
                className={`flex h-full flex-col rounded-2xl p-8 shadow-[var(--shadow-card)] ${
                  plan.featured
                    ? "bg-brand-blue text-white ring-2 ring-brand-yellow"
                    : "bg-white text-ink ring-1 ring-black/5"
                }`}
              >
                {plan.featured && (
                  <span className="mb-4 inline-block self-start rounded-full bg-brand-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                    Most Popular
                  </span>
                )}
                {plan.badge && (
                  <span
                    className={`font-display text-2xl ${
                      plan.featured ? "text-brand-yellow" : "text-brand-blue"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
                <h3 className="mt-2 text-2xl font-bold">{plan.title}</h3>
                <p
                  className={`mt-2 flex-1 text-[15px] ${
                    plan.featured ? "text-white/85" : "text-ink/70"
                  }`}
                >
                  {plan.detail}
                </p>
                <Link
                  href="/quote"
                  className={`btn mt-6 w-full ${plan.featured ? "btn-primary" : "btn-outline"}`}
                >
                  Get a Free Quote →
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-ink/50">
          *Pricing based on property size. Get an exact quote using our free
          estimator.
        </p>
      </div>
    </section>
  );
}
