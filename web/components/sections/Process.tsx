import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section id="process" className="bg-white py-20 lg:py-24">
      <div className="container-max">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-brand-blue">How It Works</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Spotless Windows in 4 Simple Steps
          </h2>
        </Reveal>

        <div className="relative mt-14">
          {/* Dashed connector (desktop) */}
          <div
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-brand-yellow lg:block"
            aria-hidden
          />
          <ol className="grid gap-10 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 0.12}>
                <li className="relative flex gap-4 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  {/* Vertical connector (mobile) */}
                  {i < PROCESS_STEPS.length - 1 && (
                    <span
                      className="absolute left-7 top-14 h-[calc(100%+1.5rem)] w-0.5 bg-brand-yellow lg:hidden"
                      aria-hidden
                    />
                  )}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-yellow font-display text-2xl text-brand-blue ring-8 ring-white">
                    {step.num}
                  </div>
                  <div className="lg:mt-5">
                    <div className="text-2xl lg:mb-1" aria-hidden>
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-brand-blue">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                      {step.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
