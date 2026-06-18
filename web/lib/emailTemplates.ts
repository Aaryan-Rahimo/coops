type ContactData = {
  name: string;
  email: string;
  phone: string;
  city: string;
  propertyType?: string;
  message?: string;
};

type QuoteLeadData = {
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
  quoteLow: number;
  quoteHigh: number;
  reference: string;
};

const wrap = (title: string, rows: string) => `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #eee;border-radius:12px;overflow:hidden">
    <div style="background:#074DA5;padding:20px 24px">
      <h1 style="color:#fff;margin:0;font-size:20px">${title}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse">
      ${rows}
    </table>
    <div style="background:#FEDB55;padding:14px 24px;font-size:13px;color:#0A0A0A">
      Coop's Pro Window Cleaning · 289-385-6658 · CoopsProWindowClean@outlook.com
    </div>
  </div>
`;

const row = (label: string, value?: string | number) =>
  value || value === 0
    ? `<tr>
        <td style="padding:10px 24px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#074DA5;width:160px">${label}</td>
        <td style="padding:10px 24px;border-bottom:1px solid #f0f0f0;color:#0A0A0A">${value}</td>
      </tr>`
    : "";

export function contactEmailHtml(d: ContactData) {
  return wrap(
    "New Website Enquiry",
    [
      row("Name", d.name),
      row("Email", d.email),
      row("Phone", d.phone),
      row("City / Area", d.city),
      row("Property Type", d.propertyType),
      row("Message", d.message),
    ].join("")
  );
}

export function contactSubject(name: string) {
  return `New Enquiry from ${name} — Coop's Website`;
}

export function quoteLeadEmailHtml(d: QuoteLeadData) {
  return wrap(
    `New Quote Lead — ${d.reference}`,
    [
      row("Name", d.name),
      row("Email", d.email),
      row("Phone", d.phone),
      row("Address", d.address),
      row("Best Time", d.bestTime),
      row("Property Type", d.propertyType),
      row("Units", d.units),
      row("Wash Type", d.washType),
      row("Sqft Range", `${d.sqftLow} – ${d.sqftHigh} sqft`),
      row("Discount", d.discount),
      row("Estimated Quote", `$${d.quoteLow} – $${d.quoteHigh}`),
    ].join("")
  );
}

export function quoteLeadSubject(name: string, reference: string) {
  return `New Quote Lead from ${name} (${reference}) — Coop's Website`;
}
