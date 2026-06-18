import Image from "next/image";
import { BUSINESS, NAV_LINKS, SERVICES, CITIES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="container-max grid grid-cols-2 gap-10 py-16 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <span className="inline-block rounded-md bg-white p-2">
            <Image
              src="/images/logo.png"
              alt="Coop's Pro Window Cleaning logo"
              width={180}
              height={62}
              className="h-12 w-auto"
            />
          </span>
          <p className="mt-4 max-w-xs text-sm text-white/80">
            Family-run. Spotless results. Eastern GTA &amp; Durham&apos;s trusted window cleaners.
          </p>
          <p className="mt-4">
            <a href={BUSINESS.phoneHref} className="font-heading text-lg font-bold text-brand-yellow">
              {BUSINESS.phone}
            </a>
          </p>
          <a
            href={BUSINESS.emailHref}
            className="text-sm text-white/80 underline-offset-4 hover:underline"
          >
            {BUSINESS.email}
          </a>
        </div>

        <div>
          <h3 className="eyebrow text-brand-yellow">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {NAV_LINKS.filter((l) => l.label !== "Home").map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors hover:text-brand-yellow">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-brand-yellow">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {SERVICES.map((s) => (
              <li key={s.title}>{s.title.replace(" Window Cleaning", " Cleaning")}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-brand-yellow">Service Areas</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/80">
            {CITIES.slice(0, 8).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Coop&apos;s Pro Window Cleaning. All rights reserved.</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
