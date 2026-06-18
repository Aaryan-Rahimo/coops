"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { CITIES, MAP_CONFIG } from "@/lib/constants";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-brand-blue-light text-brand-blue">
      Loading map…
    </div>
  ),
});

export default function ServiceAreaMap() {
  return (
    <section id="service-area" className="bg-brand-blue py-20 lg:py-24">
      <div className="container-max grid items-center gap-12 lg:grid-cols-[45%_55%]">
        <div>
          <p className="eyebrow text-brand-yellow">Where We Serve</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Proudly Serving the Eastern GTA &amp; Durham Region
          </h2>
          <p className="mt-5 max-w-md text-[17px] leading-relaxed text-white/85">
            We cover Pickering, Ajax, Whitby, and Oshawa along the lake — plus
            Uxbridge, Port Perry, Bowmanville, Clarington, and communities north
            through Georgina and the Kawartha Lakes.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {CITIES.map((city) => (
              <span
                key={city}
                className="rounded-full bg-brand-yellow px-4 py-1.5 text-sm font-medium text-ink"
              >
                {city}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/quote" className="btn btn-primary">
              Get a Quote for Your Area →
            </Link>
            <a
              href={MAP_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-white"
            >
              View on Google Maps
            </a>
          </div>
        </div>

        <div className="h-[450px] overflow-hidden rounded-xl shadow-2xl">
          <LeafletMap />
        </div>
      </div>
    </section>
  );
}
