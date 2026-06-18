# Product Requirements Document
## Coop's Pro Window Cleaning — Marketing Website

**Version:** 1.0  
**Date:** June 2026  
**Client:** Coop's Pro Window Cleaning  
**Contact:** CoopsProWindowClean@outlook.com | 289-385-6658  
**Prepared by:** Development Team

---

## 1. Project Overview

### 1.1 Business Summary

Coop's Pro Window Cleaning is a family-run window cleaning business based in the Hamilton/GTA region of Ontario. Their unique selling propositions are:

- No ladders (ground-based purified water technology)
- No chemicals (99.9% pure water, 4-stage purification system)
- Spotless, streak-free results guaranteed
- Teaching the next generation the value of hard work (youth employment focused)
- Can reach the highest windows safely

### 1.2 Goal

Deliver a polished, conversion-optimised marketing website that:
1. Builds immediate trust with local homeowners and businesses
2. Captures leads via a contact form and quote generator
3. Communicates the chemical-free, ladder-free differentiator visually
4. Ranks for local SEO in Hamilton, Burlington, Ancaster, Dundas, and surrounding GTA cities

### 1.3 Site Architecture

```
/                      → Main marketing page (single-page scroll)
/quote                 → Multi-step free quote generator (standalone page)
```

---

## 2. Design System

### 2.1 Brand Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--yellow` | `#FEDB55` | Primary accent, CTAs, highlights, badge backgrounds |
| `--blue` | `#074DA5` | Primary brand colour, headers, nav background, section backgrounds |
| `--white` | `#FFFFFF` | Card backgrounds, body text on dark sections, input fields |
| `--black` | `#0A0A0A` | Body text on light sections, fine print, borders |
| `--blue-light` | `#E8F0FB` | Subtle section backgrounds, hover states |
| `--yellow-dark` | `#D4B830` | CTA hover state, pressed state |

### 2.2 Typography

**Display / Hero Headings:** `Barlow Condensed` (700 weight) — thick, impactful, readable at large sizes. Uppercase for hero headlines.

**Section Headings (H2, H3):** `Barlow` (700 weight) — same family, standard width, sentence case.

**Body / UI Text:** `Inter` (400/500 weight) — clean, legible, widely available.

**Accent / Labels:** `Barlow` (600 weight, uppercase, tracked) — for section eyebrows, badge text, step labels.

**Import (Google Fonts):**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&family=Barlow:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

### 2.3 Type Scale

| Role | Font | Weight | Size (desktop) | Size (mobile) |
|------|------|--------|---------------|---------------|
| Hero H1 | Barlow Condensed | 700 | 72px | 42px |
| Section H2 | Barlow | 700 | 48px | 32px |
| Card H3 | Barlow | 700 | 24px | 20px |
| Body | Inter | 400 | 17px | 16px |
| Label / Eyebrow | Barlow | 600 | 13px uppercase | 12px uppercase |
| Button | Inter | 600 | 16px | 15px |

### 2.4 Spacing & Layout

- Max content width: `1200px`
- Section vertical padding: `96px` desktop / `64px` mobile
- Card border-radius: `12px`
- Button border-radius: `8px`
- Input border-radius: `8px`
- Box shadows: `0 4px 24px rgba(7, 77, 165, 0.10)` for cards
- Grid: 12-column, gap `24px`

### 2.5 Component Tokens

```css
:root {
  --yellow: #FEDB55;
  --yellow-dark: #D4B830;
  --blue: #074DA5;
  --blue-light: #E8F0FB;
  --white: #FFFFFF;
  --black: #0A0A0A;
  --radius-card: 12px;
  --radius-btn: 8px;
  --shadow-card: 0 4px 24px rgba(7, 77, 165, 0.10);
  --font-display: 'Barlow Condensed', sans-serif;
  --font-heading: 'Barlow', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

### 2.6 Button Styles

**Primary CTA (Yellow):**
- Background: `#FEDB55`, Text: `#0A0A0A`, Border: none
- Hover: background `#D4B830`, slight scale `1.02`
- Padding: `14px 28px`, font-weight 600

**Secondary CTA (Blue Outline):**
- Background: transparent, Border: `2px solid #074DA5`, Text: `#074DA5`
- Hover: Background `#074DA5`, Text `#FFFFFF`

**White Ghost (on dark backgrounds):**
- Background: transparent, Border: `2px solid #FFFFFF`, Text: `#FFFFFF`
- Hover: Background `#FFFFFF`, Text `#074DA5`

---

## 3. Main Page (`/`) — Section-by-Section Spec

---

### Section 1: Navigation Bar

**Behaviour:** Fixed sticky nav, transparent on page load. Transitions to solid `#074DA5` on scroll past 80px.

**Layout:**
```
[LOGO left] .............. [Home | About | Services | Process | Gallery | Reviews | Contact]  [CALL NOW btn - yellow]
```

**Mobile:** Hamburger menu (≤768px). Menu slides in from right, full-height drawer, blue background, yellow links.

**Logo:** Use provided logo image (Coop's Window Pro Cleaning). Height `52px` in nav.

**Sticky CTA button:** "Call Now — 289-385-6658" → `tel:2893856658` link, yellow button style.

---

### Section 2: Hero

**ID:** `#hero`

**Layout (desktop):** Full-viewport height. Two-column: left column 55% (content), right column 45% (image/visual).

**Background:** Deep blue `#074DA5` with a subtle diagonal pattern of water droplet SVG icons at 5% opacity in white.

**Left column content:**

- **Eyebrow label:** `HAMILTON'S CHEMICAL-FREE WINDOW CLEANERS` — yellow text, Barlow 600, 13px uppercase, letter-spacing 2px
- **H1:** `Crystal Clear Windows. Zero Chemicals. Zero Ladders.` — white, Barlow Condensed 700, 72px
- **Subheadline:** `We use 99.9% pure water and state-of-the-art purification technology to leave your windows spotless — guaranteed. Serving Hamilton, Burlington, and the GTA.` — white at 85% opacity, Inter 400, 19px, max-width 520px
- **Trust badges row (horizontal):** Three pill badges:
  - ✅ No Chemicals Used
  - ✅ No Ladders Needed
  - ✅ Spotless Guaranteed
  - Style: white background, blue text, border-radius 99px, `#FEDB55` checkmark icon

**CTA Button Row:**
- Button 1 (Primary): `Get a Free Quote →` — yellow, links to `/quote`
- Button 2 (Secondary/Ghost): `Call Us Now: 289-385-6658` — white ghost outline, `tel:` link
- Spacing: `gap: 16px`, flex row, wraps on mobile

**Right column visual:**
- Use the provided crew/team image from the door hanger (the three young cleaners with equipment)
- Image treatment: slight drop shadow, no border-radius clipping — let image feel natural
- Floating stat badge (bottom-left of image, absolute positioned): `"100% Pure Water"` in a yellow pill badge

**Below-the-fold indicator:** Animated bouncing chevron (white) at bottom-center of section.

**Mobile adjustments:** Single column, image appears below CTA. Hero height: `auto`, min-height `600px`.

---

### Section 3: Social Proof Bar

**Background:** `#FEDB55`  
**Height:** ~80px  
**Layout:** Horizontal scrolling strip of trust signals, centered, no padding overflow:

```
⭐ 5-Star Google Reviews  |  🏠 100+ Homes Served  |  ✅ Family-Run Business  |  💧 99.9% Pure Water  |  📞 289-385-6658
```

- Icons: emoji or simple SVG
- Text: Barlow 600, 15px, `#0A0A0A`
- Dividers: `|` in blue at 30% opacity
- On mobile: marquee / auto-scroll animation left

---

### Section 4: About Us

**ID:** `#about`  
**Background:** White  
**Layout (desktop):** Two-column equal. Left: text. Right: before/after image from door hanger (window cleaning result photo).

**Left column:**

- **Eyebrow:** `ABOUT COOP'S` — blue, uppercase label style
- **H2:** `Family-Run. Student-Led. Spotless Results.`
- **Body paragraphs:**

  > Coop's Pro Window Cleaning was founded on a simple idea: every home deserves crystal-clear windows — without harsh chemicals, without rickety ladders, and without the worry.

  > We're a family-run business with a mission that goes beyond clean glass. By employing and mentoring post-secondary students, we're teaching the next generation that hard work, integrity, and attention to detail are the foundation of any great career.

  > Our 4-stage water purification system produces 99.9% pure water. When it dries, there's nothing left behind — no residue, no streaks, no chemicals. Just glass you can be proud of.

- **Key stat cards row (3 cards):**
  - Card 1: `4-Stage` / Purification System
  - Card 2: `99.9%` / Pure Water
  - Card 3: `100%` / Streak-Free Guarantee
  - Style: Blue background, yellow number (Barlow Condensed 700, 36px), white label (Inter 500, 14px), border-radius 12px, padding 24px

**Right column:**
- Before/After image (from door hanger). Display with a custom split-screen overlay: left half labelled `BEFORE`, right half `AFTER`, with a draggable slider divider bar in yellow (`#FEDB55`). Use CSS clip-path for the split. Interact-on-hover or auto-animate on scroll-enter.
- Image caption: `"Real results from our pure water system — no chemicals, no streaks."`

---

### Section 5: Our Services

**ID:** `#services`  
**Background:** `#E8F0FB` (blue-light)  
**Layout:** Header centered, then 3-column card grid (2 on tablet, 1 on mobile)

**Section header:**
- Eyebrow: `WHAT WE OFFER`
- H2: `Window Cleaning for Every Property`
- Subtext: `Whether you're a homeowner or a business owner, we have a service tailored to your needs.`

**Service Cards (6 total):**

Each card: white background, `--shadow-card`, `--radius-card`, icon (SVG/emoji large), H3, description, and a subtle yellow bottom-border accent.

| # | Icon | Title | Description |
|---|------|-------|-------------|
| 1 | 🏠 | Residential Window Cleaning | Interior and exterior window cleaning for houses of all sizes. Pure water leaves no streaks, no residue, no chemicals. |
| 2 | 🏢 | Commercial Window Cleaning | Storefronts, office buildings, and multi-unit properties. Impress your customers and clients with spotless glass. |
| 3 | 🪟 | Screen Cleaning | We remove, clean, and reinstall your window screens as part of the service — no extra charge. |
| 4 | 💧 | Pure Water Deep Wash | Our 4-stage purification system eliminates 99.9% of impurities for a deep, long-lasting clean on heavily soiled windows. |
| 5 | 🏗️ | Post-Construction Cleaning | Removing construction dust, stickers, and debris from new builds and renovations. |
| 6 | 🔄 | Recurring Service Plans | Book weekly, bi-weekly, or seasonal plans and save up to 20%. |

**Card hover effect:** Blue border top accent `4px`, slight card lift (`translateY(-4px)`), shadow deepens.

---

### Section 6: Service Area Map

**ID:** `#service-area`  
**Background:** `#074DA5` (blue)  
**Layout (desktop):** Two-column — left: text content (45%), right: Mapbox map (55%).

**Left column:**

- **Eyebrow:** `WHERE WE SERVE` — yellow
- **H2:** `Proudly Serving Hamilton & the GTA` — white
- **Body:**

  > We cover all of Hamilton and the surrounding communities — from Ancaster and Dundas in the west to Stoney Creek in the east, and north through Burlington and Oakville.

- **City tag pills (flex-wrap):**
  Hamilton · Ancaster · Dundas · Stoney Creek · Burlington · Oakville · Waterdown · Flamborough · Brantford · Milton

  Style: yellow pill badges (`#FEDB55` bg, `#0A0A0A` text, border-radius 99px, padding `6px 16px`)

- **CTA:** `Get a Quote for Your Area →` — yellow primary button → `/quote`

**Right column — Mapbox Map:**

- **Map centre:** Hamilton, ON (lat: `43.2557`, lng: `-79.8711`)
- **Zoom:** 10
- **Style:** `mapbox://styles/mapbox/streets-v12` (light/clean style)
- **Overlay:** Semi-transparent blue polygon covering the service region (Hamilton + surrounding cities). Polygon fill: `rgba(7, 77, 165, 0.20)`. Polygon border: `#FEDB55` 2px.
- **Custom marker:** Yellow pin with the Coop's logo or droplet icon at Hamilton city centre
- **Map controls:** Only zoom in/out. Disable rotation. Disable scrolling to pan (use `scrollZoom: false` so it doesn't hijack page scroll).
- **Map container:** Height `450px`, border-radius `12px`, overflow hidden.

**Mapbox token:** Provide via environment variable `NEXT_PUBLIC_MAPBOX_TOKEN`.

**Approximate service area polygon coordinates (GeoJSON):**
```json
{
  "type": "Polygon",
  "coordinates": [[
    [-80.2, 43.4],
    [-79.6, 43.4],
    [-79.5, 43.2],
    [-79.6, 43.0],
    [-80.0, 43.0],
    [-80.2, 43.2],
    [-80.2, 43.4]
  ]]
}
```
(Refine polygon in Mapbox Studio to match actual service area before launch.)

---

### Section 7: Our Process

**ID:** `#process`  
**Background:** White  
**Layout:** Centered header, then a horizontal 4-step flow (vertical on mobile)

**Section header:**
- Eyebrow: `HOW IT WORKS`
- H2: `Spotless Windows in 4 Simple Steps`

**Process Steps (horizontal timeline on desktop, vertical on mobile):**

Connecting line: `#FEDB55` dashed line between step nodes on desktop.

| Step | Icon | Title | Description |
|------|------|-------|-------------|
| 01 | 💬 | Book Your Clean | Call us or fill out the online form. We'll confirm your appointment and provide an upfront quote — no surprises. |
| 02 | 🚐 | We Arrive On Time | Our uniformed team shows up at the scheduled time with all equipment loaded and ready to go. |
| 03 | 💧 | Pure Water System | We connect our 4-stage purification system and use a carbon fibre soft-bristle tool to safely reach and clean every pane — from the ground. |
| 04 | ✨ | Spotless Guarantee | Once dry, your windows will be crystal clear. If you're not satisfied, we come back and fix it. No questions asked. |

**Step node design:** Yellow circle (`#FEDB55`), number in `#074DA5` Barlow Condensed 700, 28px. Title in Barlow 700, blue. Description in Inter 400, dark grey.

**Mobile:** Vertical stepper with a left-side yellow bar connector.

---

### Section 8: Gallery

**ID:** `#gallery`  
**Background:** `#E8F0FB`  
**Layout:** Centered header + masonry/grid gallery

**Section header:**
- Eyebrow: `OUR WORK`
- H2: `See the Coop's Difference`
- Subtext: `Before and after photos from real homes and businesses in the Hamilton area.`

**Gallery Grid:**
- Desktop: 3-column grid, variable row heights (masonry)
- Tablet: 2-column
- Mobile: 1-column

**Image Treatment:**
- On hover: overlay appears with a yellow tint at 20% opacity + zoom `scale(1.04)` on image
- Before/After images: show with split label badge in corner (`BEFORE` = red badge, `AFTER` = green badge)
- Use images from the provided door hanger assets (before/after window photo)
- Placeholder for additional images: use blue gradient placeholder with Coop's logo centered

**Lightbox:** Click any image → full-screen lightbox modal, navigate with arrow keys or swipe.

---

### Section 9: Reviews / Testimonials

**ID:** `#reviews`  
**Background:** `#074DA5`  
**Layout:** Centered header + horizontal scrolling carousel (auto-play, pause on hover)

**Section header:**
- Eyebrow: `WHAT CLIENTS SAY` — yellow
- H2: `Trusted by Hamilton Homeowners` — white

**Review Card design:**
- Background: white, border-radius 12px, padding 32px
- Top: 5 yellow stars (★★★★★)
- Quote: Inter 400, 16px, dark, italic
- Reviewer name: Barlow 700, 16px, blue
- Reviewer location: Inter 400, 13px, grey
- Card width: `360px` fixed, cards snap in carousel

**Carousel Controls:**
- Left/right arrow buttons (white circle, blue chevron icon)
- Dot indicators below carousel
- Auto-advance: every 5 seconds
- Touch/swipe support on mobile

**Sample Reviews (to be replaced with real ones):**

> "Best window cleaning service I've used in Hamilton. The kids are professional, polite, and the windows look incredible. Zero chemicals — my whole family appreciates that!"
> — Sarah M., Ancaster

> "I was amazed they didn't need ladders. Clean every single window from the ground and the results were spotless. Will be booking every spring and fall!"
> — James T., Burlington

> "Fast, affordable, and reliable. Our storefront has never looked better. Highly recommend Coop's to any local business."
> — Linda P., Hamilton Downtown

> "Booked the 5-home deal and saved a ton. Each house was done quickly and perfectly. Genuinely impressed by the young team."
> — David K., Stoney Creek

**Google Review badge:** Below carousel, show `⭐ 5.0 on Google` badge in yellow pill with a link to Google Maps listing.

---

### Section 10: Pricing Teaser

**ID:** `#pricing`  
**Background:** White  
**Layout:** Centered header + 3-column card grid

**Section header:**
- Eyebrow: `SIMPLE PRICING`
- H2: `Deals that Save You More`

**Pricing Cards (from door hanger promotions):**

| Card | Highlight | Title | Detail |
|------|-----------|-------|--------|
| Standard | — | Light Wash | Pure water exterior clean. Starting from $X. |
| **Popular** (featured) | `15% OFF 3 HOMES` | 3-Home Bundle | Book 3 properties and save 15%. Perfect for landlords. |
| Best Value | `25% OFF 5 HOMES` | 5-Home Bundle | Book 5 properties and save 25%. Best value for property managers. |

- Featured card: Blue background, yellow badge at top reading `MOST POPULAR`, white text.
- CTA on each card: `Get a Free Quote →` → `/quote`
- Fine print: `*Pricing based on property size. Get an exact quote using our free estimator.`

---

### Section 11: Contact Us

**ID:** `#contact`  
**Background:** `#E8F0FB`  
**Layout (desktop):** Two-column — left: contact info + map embed (small), right: contact form

**Left column:**

- **Eyebrow:** `GET IN TOUCH`
- **H2:** `Ready for Spotless Windows?`
- **Contact details:**
  - 📞 `289-385-6658` (tel: link)
  - 📧 `CoopsProWindowClean@outlook.com` (mailto: link)
  - 📍 Hamilton, Ontario, Canada
  - 🕐 Hours: Monday–Saturday, 8am–6pm

- **Social links:** (if available — placeholder)

**Right column — Contact Form:**

Fields:
1. Full Name (text, required)
2. Email Address (email, required)
3. Phone Number (tel, required)
4. City / Area (text, required)
5. Property Type (select: Residential / Commercial / Other)
6. Message (textarea, optional, placeholder: "Anything we should know about your property?")

**Submit button:** `Send Message` — blue primary style, full width.

**Below form, a larger CTA section:**

Yellow background banner strip:
- Text: `Want an instant price estimate?`
- Button: `Generate a Free Quote →` — large, blue, links to `/quote`

**Form behaviour:**
- On submit: send via server action (Next.js App Router) using `Resend` for email delivery to `CoopsProWindowClean@outlook.com`
- Success state: Replace form with a green checkmark animation and message: `"Thanks! We'll be in touch within 24 hours."`
- Error state: Show red inline error messages per field.
- Validation: Client-side (HTML5 + custom) + server-side

**Email template sent to client:**
- Subject: `New Enquiry from [Name] — Coop's Website`
- Body: All form fields formatted cleanly

---

### Section 12: Footer

**Background:** `#074DA5`  
**Layout:** 4-column (2 on mobile)

**Column 1 — Brand:**
- Coop's logo (white variant)
- Tagline: `Family-run. Spotless results. Hamilton's trusted window cleaners.`
- Phone number: `289-385-6658` (yellow)
- Email: `CoopsProWindowClean@outlook.com` (white, underline on hover)

**Column 2 — Navigation:**
- About, Services, Our Process, Gallery, Reviews, Contact

**Column 3 — Services:**
- Residential Cleaning, Commercial Cleaning, Screen Cleaning, Deep Wash, Post-Construction, Recurring Plans

**Column 4 — Service Areas:**
- Hamilton, Ancaster, Dundas, Burlington, Stoney Creek, Waterdown, Flamborough, Oakville

**Bottom bar:** Copyright `© 2026 Coop's Pro Window Cleaning. All rights reserved.` | Privacy Policy

---

## 4. Quote Generator Page (`/quote`)

### 4.1 Overview

A standalone multi-step form page. No global nav or footer clutter — just the Coop's logo (linked back to `/`) and a progress bar. After completing the steps, the user receives a quote range and can download a PDF.

**URL:** `/quote`  
**Page background:** `#074DA5` (blue) with a subtle water droplet pattern at 5% opacity  
**Card container:** White, centered, max-width `640px`, border-radius `16px`, padding `48px`, box-shadow `0 8px 48px rgba(0,0,0,0.20)`

### 4.2 Progress Bar

Fixed at top of the card. Yellow fill (`#FEDB55`), blue track (`#E8F0FB`).

Steps: 1 → 2 → 3 → 4 → 5 → 6

Label below bar: `Step X of 6 — [Step Name]`

### 4.3 Step-by-Step Spec

---

#### Step 1: Property Type

**Title:** `What type of property are you cleaning?`  
**Subtitle:** `Select the option that best describes your property.`

**Options (large icon tiles, 2-column grid, select one):**

| Icon | Label | Sublabel |
|------|-------|---------|
| 🏠 | Detached Home | Single-family residential |
| 🏘️ | Semi-Detached / Townhouse | Attached residential unit |
| 🏢 | Commercial / Office | Storefront or office building |
| 🏗️ | New Build / Post-Construction | Recently built property |
| 🏠 | Condo / Apartment | Multi-unit residential |
| 🔲 | Other | Something else |

**Tile design:** White card, border `2px solid #E0E0E0`, border-radius `12px`, padding `24px`. On select: border `2px solid #FEDB55`, background `#FFFDE8`, checkmark badge top-right corner.

**CTA:** `Continue →` (yellow primary, bottom of card, disabled until selection made)

---

#### Step 2: Number of Units

**Title:** `How many units or properties are you booking?`  
**Subtitle:** `More units = bigger savings.`

**Input:** Number stepper (+ / − buttons) with value display. Min: 1, Max: 50.

**Dynamic savings badge (shows when units > 2):**
- 3–4 units: `🎉 You qualify for 15% OFF!` — yellow badge
- 5+ units: `🎉 You qualify for 25% OFF!` — yellow badge

**CTAs:** `← Back` (ghost) | `Continue →` (yellow primary)

---

#### Step 3: Wash Type

**Title:** `What level of clean do you need?`

**Options (2 tile options, full-width each):**

| Option | Icon | Title | Description |
|--------|------|-------|-------------|
| A | 💧 | Light Wash | Standard exterior clean with pure water. Ideal for regular maintenance or lightly soiled windows. |
| B | 🔥 | Deep Wash | Intensive multi-pass clean for heavily soiled, post-construction, or neglected windows. Includes screen cleaning. |

Same tile selection design as Step 1.

**CTAs:** `← Back` | `Continue →`

---

#### Step 4: Approximate Square Footage

**Title:** `What's the approximate total square footage?`  
**Subtitle:** `This is the total combined floor area of all properties. A rough estimate is fine.`

**Input:** Range slider with dynamic label display.

Slider range: `500 sqft` to `10,000 sqft` (step: 250).

Below slider: Two input fields for a range:
- `From:` [number input] sqft
- `To:` [number input] sqft

These auto-populate from the slider (±10% either side of slider value) but are editable.

**Visual guide:**
```
Small Home (under 1,500 sqft)  |  Average Home (1,500–3,000 sqft)  |  Large Home / Commercial (3,000+ sqft)
```
Shown as a labelled scale below the slider.

**CTAs:** `← Back` | `Generate My Quote →` (yellow, full-width, prominent)

---

#### Step 5: Quote Result

**Title:** `Your Estimated Quote`

**Design:** 
- Large quote range displayed in the centre of the card:
  - `$[LOW] — $[HIGH]` in Barlow Condensed 700, 56px, `#074DA5`
  - Below: `Estimated range based on your selections`

**Quote Calculation Logic:**

Base rates:

| Wash Type | Per Sqft Rate |
|-----------|--------------|
| Light Wash | $0.08–$0.12 per sqft |
| Deep Wash | $0.14–$0.20 per sqft |

Minimum charge: `$80` per property.

Formula:
```
lowQuote = max(80 * units, sqftLow * lowRate * units) * discountFactor
highQuote = max(80 * units, sqftHigh * highRate * units) * discountFactor
```

Discount factor:
- 1 unit: 1.0
- 2 units: 0.95
- 3–4 units: 0.85
- 5+ units: 0.75

Round both to nearest $5.

**Quote breakdown panel (collapsible "See Breakdown"):**
- Property Type: [value]
- Number of Units: [value]
- Wash Type: [value]
- Sq Footage Range: [low] – [high] sqft
- Discount Applied: [X%] or None
- Estimated Total: $[low] – $[high]

**Disclaimer:** `*This is an estimate only. Final pricing may vary based on property condition, number of windows, and access requirements. Contact us for a confirmed quote.`

**CTA below quote:**
- `Download PDF Quote →` (blue primary button)
- `Get a Confirmed Quote — Call 289-385-6658` (yellow secondary)
- `← Adjust Selections` (ghost)

Clicking "Download PDF Quote" → advances to Step 6 (contact info collection before download).

---

#### Step 6: Your Details (Required for PDF)

**Title:** `Almost there — where should we send your quote?`  
**Subtitle:** `Fill in your details below to download your personalised PDF quote. We may follow up within 24 hours.`

**Fields:**
1. Full Name (text, required)
2. Email Address (email, required)
3. Phone Number (tel, required)
4. Address / City (text, required, placeholder: "123 Main St, Hamilton, ON")
5. Best time to reach you (select: Morning 8am–12pm / Afternoon 12pm–4pm / Evening 4pm–7pm)

**Submit button:** `Download My PDF Quote →` (yellow, full-width)

On submit:
1. Generate PDF client-side (using `jsPDF` or `@react-pdf/renderer`)
2. Auto-download the PDF
3. Send lead data via Resend to `CoopsProWindowClean@outlook.com`
4. Show success step

---

#### Step 7: Success State (Post-Download)

**Design:** Centered, checkmark animation (green animated SVG checkmark).

**Text:**
- H2: `Your Quote is Ready!`
- Body: `Your estimated quote PDF has been downloaded. Our team will reach out within 24 hours to confirm your booking.`

**CTAs:**
- `Book Now — Call 289-385-6658` (yellow primary, tel: link)
- `Return to Homepage` (ghost)

---

### 4.4 Quote PDF Spec

**PDF design:** Professional, branded.

**Header:** Coop's logo top-left. `ESTIMATED QUOTE` label top-right in yellow badge.

**Content sections:**
1. Client Information (name, address, phone, email)
2. Quote Date and Quote Reference # (auto-generated, e.g., `CPW-20260601-001`)
3. Service Summary table:
   - Property Type | Units | Wash Type | Sqft Range | Unit Rate | Discount
4. Estimated Total: `$[LOW] — $[HIGH]` in large, bold blue
5. What's Included: bullet list of services
6. Disclaimer: estimate only, valid 30 days
7. Footer: Coop's contact info, `CoopsProWindowClean@outlook.com`, `289-385-6658`

**Colour usage in PDF:** Blue headers, yellow accent bars, white body, black text.

**PDF library:** `@react-pdf/renderer` (preferred for Next.js App Router) or `jsPDF` as fallback.

---

## 5. Technical Specifications

### 5.1 Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Email | Resend (`resend` npm package) |
| Map | Mapbox GL JS (`mapbox-gl` / `react-map-gl`) |
| PDF | `@react-pdf/renderer` |
| Animations | Framer Motion (scroll reveals, hero entrance) |
| Image Optimisation | Next.js `<Image>` component |
| Deployment | Vercel |

### 5.2 Environment Variables

```env
NEXT_PUBLIC_MAPBOX_TOKEN=pk.eyJ...
RESEND_API_KEY=re_...
NEXT_PUBLIC_SITE_URL=https://coopsprowindowcleaning.ca
```

### 5.3 File Structure

```
/app
  /page.tsx                    → Main landing page
  /quote
    /page.tsx                  → Quote generator page
  /api
    /contact/route.ts          → Contact form handler (Resend)
    /quote-lead/route.ts       → Quote PDF lead handler (Resend)

/components
  /layout
    Navbar.tsx
    Footer.tsx
  /sections
    Hero.tsx
    SocialProofBar.tsx
    About.tsx
    Services.tsx
    ServiceAreaMap.tsx
    Process.tsx
    Gallery.tsx
    Reviews.tsx
    Pricing.tsx
    Contact.tsx
  /quote
    QuoteWizard.tsx
    Step1PropertyType.tsx
    Step2Units.tsx
    Step3WashType.tsx
    Step4Footage.tsx
    Step5QuoteResult.tsx
    Step6ContactInfo.tsx
    Step7Success.tsx
    QuoteProgressBar.tsx
    QuotePDF.tsx

/lib
  quoteCalculator.ts           → Pricing logic
  emailTemplates.ts            → Resend email HTML templates

/public
  /images
    logo.png
    logo-white.png
    crew-photo.jpg
    before-after.jpg
    [gallery images]
```

### 5.4 SEO Requirements

- Page title: `Coop's Pro Window Cleaning | Hamilton, ON | Chemical-Free Window Cleaning`
- Meta description: `Hamilton's trusted chemical-free window cleaning service. No ladders, no chemicals — just spotless windows. Serving Hamilton, Burlington, Ancaster & the GTA. Call 289-385-6658.`
- Open Graph image: Hero image with logo overlay
- Canonical URL set
- Schema.org `LocalBusiness` JSON-LD:
  ```json
  {
    "@type": "LocalBusiness",
    "name": "Coop's Pro Window Cleaning",
    "telephone": "+12893856658",
    "email": "CoopsProWindowClean@outlook.com",
    "areaServed": "Hamilton, Ontario",
    "priceRange": "$$"
  }
  ```
- All images: descriptive `alt` text
- Heading hierarchy respected (one H1 per page)

### 5.5 Performance

- Lighthouse score target: 90+ all categories
- Images: WebP format, lazy loaded, `next/image` with proper `sizes` props
- Fonts: `display=swap`, preconnect to Google Fonts
- Mapbox: Lazy-loaded (only initialises when section enters viewport)
- Framer Motion: `whileInView` with `viewport={{ once: true }}` for scroll reveals
- No layout shift (CLS < 0.1): Reserve space for images and map before load

### 5.6 Accessibility

- Keyboard-navigable: all interactive elements reachable with Tab, activated with Enter/Space
- Focus rings: `outline: 2px solid #074DA5` (visible, not hidden)
- Colour contrast: all text passes WCAG AA (4.5:1 minimum)
- `prefers-reduced-motion`: all animations respect this media query
- Form labels: all inputs have associated `<label>` elements
- Images: all have descriptive `alt` attributes
- ARIA: modal/lightbox uses `role="dialog"` and `aria-modal="true"`

---

## 6. Animations & Motion

| Element | Animation | Trigger |
|---------|-----------|---------|
| Hero H1 | Fade in + slide up (40px) | Page load, 0.2s delay |
| Hero subheading | Fade in + slide up | Page load, 0.4s delay |
| Hero CTA buttons | Fade in | Page load, 0.6s delay |
| Hero trust badges | Stagger fade in | Page load, 0.8s |
| Section headers (all) | Fade in + slide up | Scroll enter |
| Service cards | Stagger fade in (left to right) | Scroll enter |
| Process steps | Sequential reveal with line draw | Scroll enter |
| Stats in About | Count-up number animation | Scroll enter |
| Gallery images | Stagger fade in | Scroll enter |
| Quote wizard step transitions | Slide left (forward) / slide right (back) | Step navigation |
| Quote range display | Count-up animation | Step 5 load |

---

## 7. Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|---------------|
| Mobile | < 640px | Single column, stacked nav (hamburger), larger touch targets |
| Tablet | 640px–1024px | 2-column grids, condensed nav |
| Desktop | > 1024px | Full layout as specified |

---

## 8. Content Assets Required from Client

Before development begins, request the following from Coop's:

- [ ] High-res version of the logo (PNG with transparent background, min 500px wide)
- [ ] White/light version of the logo for dark backgrounds
- [ ] Gallery photos (before/after window cleaning photos, 8–12 images minimum)
- [ ] Crew photo (provided on door hanger — request original high-res file)
- [ ] Google Reviews (screenshots or copy of actual customer reviews with names)
- [ ] Confirmation of exact service area cities
- [ ] Confirmation of pricing ranges for quote calculator calibration
- [ ] Any certifications, insurance documentation for trust signals
- [ ] Social media profile URLs (Instagram, Facebook if active)

---

## 9. Launch Checklist

- [ ] All copy proofed by client
- [ ] Resend email delivery tested (contact form + quote lead)
- [ ] Mapbox service area polygon reviewed and approved
- [ ] Quote calculator pricing confirmed with client
- [ ] PDF quote template approved
- [ ] All images optimised (WebP, correct dimensions)
- [ ] Meta tags and OG image set
- [ ] Schema.org JSON-LD validated
- [ ] Lighthouse audit passing (90+ all categories)
- [ ] Mobile tested on iOS Safari and Android Chrome
- [ ] Contact form tested end-to-end
- [ ] Quote wizard tested end-to-end with PDF download
- [ ] Analytics (Google Analytics 4 or Plausible) installed
- [ ] Google Search Console domain verified
- [ ] Domain DNS pointing to Vercel
- [ ] SSL certificate active

---

*End of PRD — Coop's Pro Window Cleaning v1.0*
