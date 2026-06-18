export type WashType = "light" | "deep";

export const WASH_RATES: Record<WashType, { low: number; high: number; label: string }> = {
  light: { low: 0.08, high: 0.12, label: "Light Wash" },
  deep: { low: 0.14, high: 0.2, label: "Deep Wash" },
};

const MIN_CHARGE = 80;

export function discountFactor(units: number): number {
  if (units >= 5) return 0.75;
  if (units >= 3) return 0.85;
  if (units === 2) return 0.95;
  return 1.0;
}

export function discountLabel(units: number): string {
  if (units >= 5) return "25%";
  if (units >= 3) return "15%";
  if (units === 2) return "5%";
  return "None";
}

const roundTo5 = (n: number) => Math.round(n / 5) * 5;

export function calculateQuote(opts: {
  units: number;
  washType: WashType;
  sqftLow: number;
  sqftHigh: number;
}) {
  const { units, washType, sqftLow, sqftHigh } = opts;
  const rate = WASH_RATES[washType];
  const factor = discountFactor(units);

  const low = roundTo5(
    Math.max(MIN_CHARGE * units, sqftLow * rate.low * units) * factor
  );
  const high = roundTo5(
    Math.max(MIN_CHARGE * units, sqftHigh * rate.high * units) * factor
  );

  return { low, high };
}

export function generateReference(): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  const rand = String(Math.floor(Math.random() * 1000)).padStart(3, "0");
  return `CPW-${ymd}-${rand}`;
}
