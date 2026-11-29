# Alleppey Houseboats & Backwater Tours Website

A responsive single-page website for a houseboat and backwater tour company in Alappuzha (Alleppey), Kerala. It shows the houseboat fleet by category and the boating experiences on offer. Customers send enquiries over **WhatsApp**: every enquiry opens WhatsApp with a message already written.

There is no backend, build step or framework. It is plain HTML, CSS and JavaScript.

The repo holds **several design versions** side by side. The root page is a chooser you can share with the client so they can preview each version and pick one.

## Live links

| Page | URL |
|------|-----|
| Version chooser (share this) | https://pushpamangalam2000.github.io/boating/ |
| Version 01: Luxury Resort | https://pushpamangalam2000.github.io/boating/boat_lux/ |
| Version 02: Luxury Light | https://pushpamangalam2000.github.io/boating/boat_lux_light/ |

---

## Quick start

1. Open the root `index.html` in a browser to see the chooser, or open `boat_lux/index.html` directly.
2. Edit the details in the `CONFIG` block at the top of each version's `script.js` (see below).
3. Push to `main`. GitHub Pages republishes automatically.

---

## Project structure

```
boating/
├── index.html            # Version chooser (landing page for the client)
├── assets/               # Shared photos, used by every version
│   ├── luxury/           # one folder per boat type
│   │   ├── luxury-exterior-dusk.jpg
│   │   ├── luxury-living-lounge.jpg
│   │   ├── luxury-guests-lounge.jpg
│   │   ├── luxury-dining-nook.jpg
│   │   ├── luxury-daybed-lake-view.jpg
│   │   ├── luxury-bedroom.jpg
│   │   └── luxury-bathroom-jacuzzi.jpg
│   ├── luxury-jacuzzi/   # luxury houseboat with jacuzzi
│   │   ├── luxury-jacuzzi-exterior-poster.jpg
│   │   ├── luxury-jacuzzi-sunset-lounge-guests.jpg
│   │   ├── luxury-jacuzzi-living-dining.jpg
│   │   ├── luxury-jacuzzi-lounge-wicker-chairs.jpg
│   │   ├── luxury-jacuzzi-front-lounge-helm.jpg
│   │   ├── luxury-jacuzzi-dining-family.jpg
│   │   ├── luxury-jacuzzi-bedroom.jpg
│   │   ├── luxury-jacuzzi-bedroom-wide.jpg
│   │   └── luxury-jacuzzi-jacuzzi-bathtub.jpg
│   └── backwaters/       # scenery (not boats)
│       └── backwaters-palms-canal.jpg   # CC BY 4.0, see Photo credits
├── boat_lux/             # Version 01: Luxury Resort
│   ├── index.html        # Page layout, SEO tags, SVG icon sprite
│   ├── styles.css        # All styling; brand colours and fonts are in :root
│   └── script.js         # Config, content data and all page behaviour
├── boat_lux_light/       # Version 02: Luxury Light (copy of boat_lux with a light hero;
│                         #   the overrides are at the end of its styles.css)
├── design.md             # Original design brief
├── README.md             # This file
└── .nojekyll             # Tells GitHub Pages to serve files as they are
```

### Photo naming

Photos are grouped by boat category (not by boat name) in `assets/<category>/` and named `<category>-<what-it-shows>.jpg`: lowercase, words separated by hyphens, no spaces. For example `assets/luxury/luxury-bedroom.jpg`. Versions reference them with a relative path such as `../assets/luxury/luxury-bedroom.jpg`. If a category has more than one boat, add a number: `luxury-2-bedroom.jpg`.

### Adding a new version

1. Copy an existing version folder, e.g. `boat_lux/` → `boat_classic/`, and restyle it.
2. Keep image paths pointing at `../assets/...` so every version shares the same photos.
3. Add an entry to the `VERSIONS` list in the root `index.html`:
   ```js
   { folder: "boat_classic", name: "Classic Kerala", description: "…",
     image: "assets/luxury/luxury-exterior-dusk.jpg", colors: ["#…", "#…"] },
   ```
4. Commit and push. The new card appears on the chooser.

The sections below describe the **boat_lux** version.

---

## Page sections

| # | Section | Notes |
|---|---------|-------|
| 1 | Sticky header | Stays at the top and turns solid on scroll, with a mobile menu and a "Chat on WhatsApp" button |
| 2 | Hero | Full-screen photo, headline and two buttons |
| 2b | Services strip | Quick-link chips under the banner (Houseboat Stays, Shikara, Kayaking, Speed Boating, Jet Ski, …). Edit the `SERVICES` list in `script.js`; each chip opens the enquiry form with that activity selected |
| 3 | Why Alleppey | Intro story and 4 highlight cards |
| 4 | Houseboats | Category filters, cards with photo carousels, "View Details" popup and an Enquire button |
| 5 | Boating experiences | 14 image-led activity cards with duration and an Enquire link |
| 6 | Gallery | Photo grid that opens photos large, with arrow-key and swipe navigation |
| 7 | Enquiry form | Fields change with the enquiry type and the message is sent through WhatsApp |
| 8 | Testimonials | Rotating reviews with star ratings |
| 9 | FAQ | Questions that open and close: season, timings, inclusions, cancellation, children and pets |
| 10 | Footer | Contact details, Google Map of the jetty, social links |
| 11 | Floating WhatsApp | Bottom-right button on every screen |

---

## Configuration

Everything you need to edit is at the **top of `boat_lux/script.js`**.

### Business details: `CONFIG`

```js
const CONFIG = {
  businessName: "Alleppey Backwater Houseboats",
  shortName: "Backwater Houseboats",
  whatsappNumber: "919876543210", // international format, NO "+" or spaces
  phone: "+91 98765 43210",
  email: "hello@example.com",
  location: "Finishing Point, Punnamada, Alappuzha, Kerala 688013",
  mapQuery: "Alappuzha Boat Jetty, Kerala",
  generalMessage: "Hi, I'd like to know more about your houseboats.",
  heroImage: "https://picsum.photos/seed/alleppey-hero/1920/1200",
  social: { instagram: "...", facebook: "...", youtube: "..." },
};
```

These values fill the header, enquiry section, footer, map and all WhatsApp links automatically.

### Houseboats: `BOATS`

Each boat is one object. To add a boat, copy an existing one and change the values:

```js
{
  id: "luxury-signature",        // unique, no spaces
  name: "Signature Luxury Houseboat",
  category: "Luxury",            // must match a name in CATEGORIES
  bedrooms: 3,                   // 1–6
  guests: 6,
  idealFor: "Honeymoons & anniversaries", // shown as "Ideal for …" on the card
  description: "Short paragraph shown in the details popup.",
  features: ["ac", "bath", "deck", "lounge", "wifi", "tv", "chef", "meals", "jacuzzi", "sunset"],
  images: ["../assets/luxury/luxury-exterior-dusk.jpg", "../assets/luxury/luxury-bedroom.jpg", "..."],
  included: [...DEFAULT_INCLUDED, "Jacuzzi use"],   // optional
  excluded: [...DEFAULT_EXCLUDED],                   // optional
}
```

**Feature keys** (defined in `FEATURES`):

| Key | Label |
|-----|-------|
| `ac` | AC bedrooms |
| `bath` | Attached bathrooms |
| `deck` | Upper deck |
| `lounge` | Glass-walled lounge |
| `wifi` | Wi-Fi |
| `tv` | TV |
| `chef` | Private chef |
| `meals` | Kerala meals included |
| `jacuzzi` | Jacuzzi |
| `pool` | Private pool |
| `sunset` | Sunset deck |

### Categories: `CATEGORIES`

```js
const CATEGORIES = ["Luxury", "Premium", "Deluxe", "Budget"];
```

Rename these to match your fleet, and update each boat's `category` to match. Filter buttons appear only for categories that have at least one boat.
### Other content

| Array | What it controls |
|-------|------------------|
| `ACTIVITIES` | Boating experience cards and the activity checkboxes in the form |
| `GALLERY` | Gallery photos (`src` + `alt`) |
| `TESTIMONIALS` | Guest reviews (`name`, `from`, `rating` 1–5, `text`) |
| `DEFAULT_INCLUDED` / `DEFAULT_EXCLUDED` | Default included and not-included lists in the boat popup |

Static text such as the hero, the intro story and the FAQ is edited directly in `boat_lux/index.html`.

---

## Enquiry form

The form changes based on the **enquiry type**:

| Type | Extra fields |
|------|--------------|
| Houseboat stay | Category → boat (list narrowed by category), cruise type (Day / Overnight / Multi-day), bedrooms, check-in date, nights |
| Boating activity | One or more activities (checkboxes), preferred date, time slot |
| Custom package | Start date, number of days (notes become required) |

**Always shown:** name, phone, adults, children, pickup (Yes/No, with a "pickup from" field), meal preference, special occasion and notes.

When the form is submitted, required fields are checked, then a formatted message like this opens in WhatsApp:

```
🛶 *New Enquiry – Backwater Houseboats*

👤 Name: Anita Nair
📞 Phone: +91 98765 43210
🏠 Houseboat: Signature Luxury Houseboat (Luxury, 3BR)
🌙 Cruise: Overnight · 2 nights
🛏️ Bedrooms: 3
📅 Check-in: 12 Dec 2026
👨‍👩‍👧 Guests: 4 adults, 2 children
🚗 Pickup: Yes – from Kochi airport
🍛 Meals: Kerala special
🎉 Occasion: Anniversary
📝 Notes: ...
```

Every **Enquire** button on the site scrolls to this form and fills in the boat or activity it came from.

---

## Styling

Brand colours and fonts are CSS variables at the top of `boat_lux/styles.css`:

```css
--lagoon-900: #0f2c30;  /* deep lagoon teal (dark sections, buttons) */
--champagne:  #b8976a;  /* accent */
--ivory:      #fbf8f3;  /* page background */
--sand:       #f3ede3;  /* alternate sections */
--ink:        #14191b;  /* text */
--font-head:  "Cormorant Garamond", serif;
--font-body:  "Jost", sans-serif;
```

The look is meant to feel like a luxury resort: an elegant serif for headings with one word in champagne italic, small spaced-out capitals for labels, square-edged buttons, underline-style form fields, plenty of whitespace, and no prices anywhere on the page. Every boat and activity leads to a personal enquiry instead.

---

## Features

- **Responsive:** built for phones first, with a mobile menu and swipeable carousels.
- **Accessible:** alt text, skip link, keyboard-friendly popups (Esc closes them), visible focus outlines, screen-reader labels, and reduced animation for people who turn motion off.
- **Fast:** images load only as they scroll into view, there are no frameworks, and the only outside resources are Google Fonts and the map.
- **SEO:** title, description and keywords for *Alleppey houseboat booking*, *Alappuzha backwater tour* and *Kerala houseboat*, plus Open Graph and Twitter preview tags.
- **Animations:** sections fade in as you scroll, the hero photo slowly zooms, card photos zoom gently on hover, and activity descriptions appear on hover.

---

## Before going live

- [ ] Set `whatsappNumber` in `CONFIG` to your number in international format without `+` (e.g. `919876543210`).
- [ ] Update the phone, email, location, map search and social links in `CONFIG`.
- [ ] Rename `CATEGORIES` to match your fleet.
- [ ] Replace the boats, descriptions and "Ideal for" lines in `BOATS` with your real fleet.
- [ ] Replace the remaining placeholder images. The hero, intro, the Signature Luxury Houseboat card and 5 gallery photos already use `assets/luxury/`; every other `ph("...")` call still loads a random stock photo. Add photos as `assets/<category>/<category>-<description>.jpg` and reference them as `"../assets/..."`.
- [ ] Review the placeholder text in `boat_lux/index.html`: the hero tagline, the FAQ answers and the inclusions.
- [ ] Replace the sample `TESTIMONIALS` with real guest reviews.
- [ ] If you move to a custom domain, update `<link rel="canonical">` and the `og:image` URLs.

---

## Browser support

Works in current versions of Chrome, Edge, Firefox and Safari, including mobile. The popups use the native `<dialog>` element.

---

## Photo credits

- `assets/backwaters/backwaters-palms-canal.jpg`: "Kerala backwaters, Palm trees, India" by Vyacheslav Argenberg, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Palm_trees,_India.jpg), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credited in the Version 02 footer. Keep that credit while the photo is used, or replace it with your own backwaters photo.
- All other photos in `assets/` belong to the business.
