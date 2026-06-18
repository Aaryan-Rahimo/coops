export const BUSINESS = {
  name: "Coop's Pro Window Cleaning",
  phone: "289-385-6658",
  phoneHref: "tel:2893856658",
  email: "CoopsProWindowClean@outlook.com",
  emailHref: "mailto:CoopsProWindowClean@outlook.com",
  location: "Eastern GTA & Durham Region, Ontario, Canada",
  hours: "Monday–Saturday, 8am–6pm",
};

/** From Google Business Profile — https://maps.google.com/?q=Coop's+Pro+Window+Cleaning */
export const MAP_CONFIG = {
  center: [44.0187004, -78.826038] as [number, number],
  zoom: 9,
  businessLocation: [44.0187004, -78.826038] as [number, number],
  googleMapsUrl:
    "https://www.google.com/maps/place/Coop's+Pro+Window+Cleaning/@44.0187004,-78.826038,9z/data=!3m1!4b1!4m6!3m5!1s0xab25d38fe5661a7f:0x431b37b7c35bbce6!8m2!3d44.0187004!4d-78.826038!16s%2Fg%2F11zb3vd_gm",
};

/**
 * Eastern GTA / Durham Region service polygon [lat, lng]
 * Traced from the business's Google Maps service area boundary.
 */
export const SERVICE_AREA: [number, number][] = [
  [43.815, -79.105], // Pickering lakefront (western limit)
  [43.838, -79.058],
  [43.853, -79.02],
  [43.888, -78.942],
  [43.903, -78.862],
  [43.912, -78.772],
  [43.922, -78.682],
  [43.945, -78.592],
  [43.972, -78.542], // Newcastle
  [44.01, -78.51],
  [44.075, -78.545],
  [44.135, -78.605],
  [44.195, -78.675],
  [44.248, -78.748],
  [44.305, -78.815], // Little Britain / Kawartha Lakes
  [44.328, -78.905],
  [44.338, -79.02],
  [44.335, -79.095],
  [44.318, -79.165],
  [44.285, -79.225], // Lake Simcoe — Georgina / Beaverton
  [44.24, -79.265],
  [44.185, -79.278],
  [44.115, -79.262], // Stouffville east / Uxbridge
  [44.055, -79.238],
  [43.985, -79.205],
  [43.925, -79.168],
  [43.865, -79.132],
  [43.815, -79.105],
];

/** @deprecated Use SERVICE_AREA — kept for backwards compatibility */
export const GTA_SERVICE_AREA = SERVICE_AREA;

export const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  {
    icon: "🏠",
    title: "Residential Window Cleaning",
    description:
      "Interior and exterior window cleaning for houses of all sizes. Pure water leaves no streaks, no residue, no chemicals.",
  },
  {
    icon: "🏢",
    title: "Commercial Window Cleaning",
    description:
      "Storefronts, office buildings, and multi-unit properties. Impress your customers and clients with spotless glass.",
  },
  {
    icon: "🪟",
    title: "Screen Cleaning",
    description:
      "We remove, clean, and reinstall your window screens as part of the service — no extra charge.",
  },
  {
    icon: "💧",
    title: "Pure Water Deep Wash",
    description:
      "Our 4-stage purification system eliminates 99.9% of impurities for a deep, long-lasting clean on heavily soiled windows.",
  },
  {
    icon: "🏗️",
    title: "Post-Construction Cleaning",
    description:
      "Removing construction dust, stickers, and debris from new builds and renovations.",
  },
  {
    icon: "🔄",
    title: "Recurring Service Plans",
    description:
      "Book weekly, bi-weekly, or seasonal plans and save up to 20%.",
  },
];

export const CITIES = [
  "Pickering",
  "Ajax",
  "Whitby",
  "Oshawa",
  "Bowmanville",
  "Clarington",
  "Uxbridge",
  "Port Perry",
  "Stouffville",
  "Georgina",
  "Scugog",
  "Newcastle",
  "Brock",
];

export const PROCESS_STEPS = [
  {
    num: "01",
    icon: "💬",
    title: "Book Your Clean",
    description:
      "Call us or fill out the online form. We'll confirm your appointment and provide an upfront quote — no surprises.",
  },
  {
    num: "02",
    icon: "🚐",
    title: "We Arrive On Time",
    description:
      "Our uniformed team shows up at the scheduled time with all equipment loaded and ready to go.",
  },
  {
    num: "03",
    icon: "💧",
    title: "Pure Water System",
    description:
      "We connect our 4-stage purification system and use a carbon fibre soft-bristle tool to safely reach and clean every pane — from the ground.",
  },
  {
    num: "04",
    icon: "✨",
    title: "Spotless Guarantee",
    description:
      "Once dry, your windows will be crystal clear. If you're not satisfied, we come back and fix it. No questions asked.",
  },
];

export const REVIEWS = [
  {
    quote:
      "Best window cleaning service I've used in Durham Region. The kids are professional, polite, and the windows look incredible. Zero chemicals — my whole family appreciates that!",
    name: "Sarah M.",
    location: "Pickering",
  },
  {
    quote:
      "I was amazed they didn't need ladders. Clean every single window from the ground and the results were spotless. Will be booking every spring and fall!",
    name: "James T.",
    location: "Ajax",
  },
  {
    quote:
      "Fast, affordable, and reliable. Our storefront has never looked better. Highly recommend Coop's to any local business.",
    name: "Linda P.",
    location: "Oshawa",
  },
  {
    quote:
      "Booked the 5-home deal and saved a ton. Each house was done quickly and perfectly. Genuinely impressed by the young team.",
    name: "David K.",
    location: "Whitby",
  },
];

export const GALLERY = [
  { src: "/images/image2.webp", alt: "Coop's crew with equipment in front of a clean two-storey home", span: "tall" },
  { src: "/images/image1.webp", alt: "Lakeside home with spotless deck-level windows cleaned by Coop's" },
  { src: "/images/image3.webp", alt: "Crew member with sign in front of a large brick home with crystal-clear windows" },
  { src: "/images/image7.webp", alt: "Two crew members cleaning windows from a deck — no ladders needed", span: "tall" },
  { src: "/images/image5.webp", alt: "Pure water pole reaching upper windows of a detached home" },
  { src: "/images/image4.webp", alt: "Backyard view of a home with freshly cleaned windows" },
  { src: "/images/image6.webp", alt: "Coop's technician with the 4-stage pure water purification cart" },
  { src: "/images/image8.webp", alt: "Coop's student crew ready to clean windows chemical-free" },
];
