import { jsPDF } from "jspdf";

export type QuotePdfData = {
  reference: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  bestTime?: string;
  propertyType: string;
  units: number;
  washType: string;
  sqftLow: number;
  sqftHigh: number;
  discount: string;
  unitRate: string;
  quoteLow: number;
  quoteHigh: number;
};

const BLUE: [number, number, number] = [7, 77, 165];
const YELLOW: [number, number, number] = [254, 219, 85];
const INK: [number, number, number] = [10, 10, 10];

export function generateQuotePdf(d: QuotePdfData) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const M = 48;

  // Header band
  doc.setFillColor(...BLUE);
  doc.rect(0, 0, W, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("COOP'S PRO WINDOW CLEANING", M, 45);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Chemical-Free · Ladder-Free · Spotless Guaranteed", M, 64);

  // Quote badge
  doc.setFillColor(...YELLOW);
  doc.roundedRect(W - M - 130, 28, 130, 34, 6, 6, "F");
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize?.(12);
  doc.setFontSize(12);
  doc.text("ESTIMATED QUOTE", W - M - 65, 49, { align: "center" });

  let y = 130;

  // Reference + date
  doc.setTextColor(...INK);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Quote Ref: ${d.reference}`, M, y);
  doc.text(`Date: ${new Date().toLocaleDateString("en-CA")}`, W - M, y, { align: "right" });

  y += 24;

  // Section: Client Information
  const sectionTitle = (label: string) => {
    doc.setFillColor(...BLUE);
    doc.rect(M, y, 4, 16, "F");
    doc.setTextColor(...BLUE);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(label, M + 12, y + 13);
    y += 30;
  };

  const line = (label: string, value: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...INK);
    doc.text(label, M, y);
    doc.setFont("helvetica", "normal");
    doc.text(value, M + 150, y);
    y += 20;
  };

  sectionTitle("Client Information");
  line("Name", d.name);
  line("Address", d.address);
  line("Phone", d.phone);
  line("Email", d.email);
  if (d.bestTime) line("Best Time", d.bestTime);

  y += 10;
  sectionTitle("Service Summary");
  line("Property Type", d.propertyType);
  line("Units", String(d.units));
  line("Wash Type", d.washType);
  line("Sqft Range", `${d.sqftLow} - ${d.sqftHigh} sqft`);
  line("Unit Rate", d.unitRate);
  line("Discount", d.discount);

  // Estimated total box
  y += 14;
  doc.setFillColor(...YELLOW);
  doc.roundedRect(M, y, W - M * 2, 70, 8, 8, "F");
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Estimated Total", M + 20, y + 26);
  doc.setTextColor(...BLUE);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text(`$${d.quoteLow} - $${d.quoteHigh}`, M + 20, y + 55);
  y += 90;

  // What's included
  sectionTitle("What's Included");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  const included = [
    "Exterior window cleaning with 99.9% pure water",
    "Screen cleaning, removal & reinstall (no extra charge)",
    "Frame and sill wipe-down",
    "100% streak-free guarantee — we return if not satisfied",
  ];
  included.forEach((item) => {
    doc.text(`•  ${item}`, M, y);
    y += 18;
  });

  y += 8;
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  const disclaimer =
    "This is an estimate only and is valid for 30 days. Final pricing may vary based on property condition, number of windows, and access requirements. Contact us for a confirmed quote.";
  doc.text(doc.splitTextToSize(disclaimer, W - M * 2), M, y);

  // Footer
  const H = doc.internal.pageSize.getHeight();
  doc.setFillColor(...BLUE);
  doc.rect(0, H - 50, W, 50, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("289-385-6658", M, H - 28);
  doc.setFont("helvetica", "normal");
  doc.text("CoopsProWindowClean@outlook.com", M, H - 14);
  doc.text("Eastern GTA & Durham Region, Ontario, Canada", W - M, H - 21, { align: "right" });

  doc.save(`Coops-Quote-${d.reference}.pdf`);
}
