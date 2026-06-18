import Reveal from "@/components/ui/Reveal";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <section id="services" className="bg-brand-blue-light py-20 lg:py-24">
      <div className="container-max">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-brand-blue">What We Offer</p>
          <h2 className="mt-3 text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
            Window Cleaning for Every Property
          </h2>
          <p className="mt-4 text-[17px] text-ink/70">
            Whether you&apos;re a homeowner or a business owner, we have a service
            tailored to your needs.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.08}>
              <article className="group h-full rounded-xl border-b-4 border-brand-yellow bg-white p-7 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-t-4 hover:border-t-brand-blue hover:shadow-[0_12px_32px_rgba(7,77,165,0.18)]">
                <span className="text-4xl">{service.icon}</span>
                <h3 className="mt-4 text-xl font-bold text-brand-blue">{service.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
