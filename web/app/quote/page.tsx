import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import QuoteWizard from "@/components/quote/QuoteWizard";

export const metadata: Metadata = {
  title: "Free Quote | Coop's Pro Window Cleaning",
  description:
    "Get an instant window cleaning estimate for your Eastern GTA or Durham Region property in under a minute.",
};

export default function QuotePage() {
  return (
    <main className="water-pattern flex min-h-screen flex-col items-center bg-brand-blue px-4 py-8">
      <Link href="/" className="mb-8" aria-label="Back to Coop's home">
        <span className="inline-block rounded-md bg-white px-3 py-2">
          <Image
            src="/images/logo.png"
            alt="Coop's Pro Window Cleaning logo"
            width={170}
            height={58}
            priority
            className="h-11 w-auto"
          />
        </span>
      </Link>
      <QuoteWizard />
    </main>
  );
}
