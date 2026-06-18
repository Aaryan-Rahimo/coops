import { BUSINESS } from "@/lib/constants";

const ITEMS = [
  "⭐ 5-Star Google Reviews",
  "🏠 100+ Homes Served",
  "✅ Family-Run Business",
  "💧 99.9% Pure Water",
  `📞 ${BUSINESS.phone}`,
];

function Strip() {
  return (
    <>
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center gap-6 whitespace-nowrap">
          <span className="font-heading text-[15px] font-semibold text-ink">{item}</span>
          <span className="text-brand-blue/30">|</span>
        </span>
      ))}
    </>
  );
}

export default function SocialProofBar() {
  return (
    <div className="overflow-hidden bg-brand-yellow py-5">
      {/* Desktop: centered static row */}
      <div className="container-max hidden flex-wrap items-center justify-center gap-6 md:flex">
        <Strip />
      </div>
      {/* Mobile: marquee */}
      <div className="flex md:hidden">
        <div className="animate-marquee flex shrink-0 items-center gap-6 pr-6">
          <Strip />
          <Strip />
        </div>
      </div>
    </div>
  );
}
