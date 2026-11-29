# Alappuzha Backwater Escapes – Website

A responsive single-page website for a houseboat and backwater tour company in Alappuzha (Alleppey), Kerala. It shows the houseboat fleet by category and the boating experiences on offer. Customers send enquiries over **WhatsApp**: every enquiry opens WhatsApp with a message already written.

There is no backend, build step or framework. It is plain HTML, CSS and JavaScript.

The repo holds **several design versions** side by side. The root page is a chooser you can share with the client so they can preview each version and pick one.

## Live links

| Page | URL |
|------|-----|
| Version chooser (share this) | https://pushpamangalam2000.github.io/boating/ |
| Version 01: Luxury Resort | https://pushpamangalam2000.github.io/boating/boat_lux/ |
| Version 02: Luxury Light | https://pushpamangalam2000.github.io/boating/boat_lux_light/ |
| Version 03: Blue Horizon | https://pushpamangalam2000.github.io/boating/boat_lux_v3/ |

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
│   ├── backwaters/       # scenery (not boats)
│   │   ├── backwaters-calm-canal.jpg        # Version 02 banner (Pexels)
│   │   ├── backwaters-palms-lake.jpg        # gallery (Pexels)
│   │   ├── backwaters-calm-lake-canoe.jpg   # gallery, v3 closing (Pexels)
│   │   ├── blue-horizon-sea.jpg             # Version 03 banner (Pexels)
│   │   ├── greenery-canal-bridge.jpg        # Version 03 "Why Alleppey" (Pexels)
│   │   └── greenery-paddy-palms.jpg         # Version 03 "Why Alleppey" (Pexels)
│   └── experiences/      # one photo per boating experience
│       ├── shikara-canal.jpg                # CC BY 4.0, see Photo credits
│       ├── kayaking-lake.jpg                # Pexels
│       ├── canoe-calm-lake.jpg              # Pexels
│       ├── speedboat-alappuzha.jpg          # Pexels
│       ├── motorboat-backwaters.jpg         # Pexels
│       └── fishing-boat.jpg                 # Pexels
├── boat_lux/             # Version 01: Luxury Resort
│   ├── index.html        # Page layout, SEO tags, SVG icon sprite
│   ├── styles.css        # All styling; brand colours and fonts are in :root
│   └── script.js         # Config, content data and all page behaviour
├── boat_lux_light/       # Version 02: Luxury Light (copy of boat_lux with a light hero;
│                         #   the overrides are at the end of its styles.css)
├── boat_lux_v3/          # Version 03: Blue Horizon (copy of boat_lux_light: sea-horizon banner,
│                         #   greenery in "Why Alleppey", About Us carousel, 4 experiences,
│                         #   closing "Your Alappuzha escape starts here", brighter gallery/footer)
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
| 2b | Services strip | Quick-link chips under the banner (Houseboat Stays, Shikara, Kayaking, Speed Boating, Canoe, Sunset Cruises, Fishing). Edit the `SERVICES` list in `script.js`; each chip opens the enquiry form with that activity selected |
| 3 | Why Alleppey | Intro story and 4 highlight cards |
| 4 | Houseboats | Category filters, cards with photo carousels, "View Details" popup and an Enquire button |
| 5 | Boating experiences | 9 image-led activity cards with duration and an Enquire link |
| 6 | Gallery | 8 real photos (our boats and Alappuzha backwaters) in a grid that opens photos large, with arrow-key and swipe navigation |
| 7 | Enquiry form | Short form: houseboat category or activity, date, adults, optional name. Sent through WhatsApp |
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
  businessName: "Alappuzha Backwater Escapes",
  shortName: "Alappuzha Backwater Escapes",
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

The form is kept deliberately short so enquiring takes seconds. Everything else is discussed on WhatsApp.

| Type | Fields |
|------|--------|
| Houseboat stay | Category (Luxury / Premium / Deluxe / Budget / Any), cruise (Overnight / Day cruise) and bedrooms needed (optional: Not sure / 1 / 2 / 3 / 4+). No specific boat is chosen. |
| Boating activity | Activity (one dropdown) |
| Both | **From*** date, **To** date (optional), **Adults***, plus an optional name |

The guest's phone number isn't asked for, because WhatsApp already shows it. The message that opens in WhatsApp looks like this:

```
🛶 *New Enquiry – Alappuzha Backwater Escapes*

👤 Name: Anu
🏠 Houseboat: Luxury category
🌙 Cruise: Overnight
📅 Dates: 20 Dec 2026 → 22 Dec 2026
👥 Adults: 4
🛏️ Bedrooms: 2

Please share availability and details. Thank you!
```

Every **Enquire** button scrolls to this form. A boat's button pre-selects its **category**, and an activity's button pre-selects that activity.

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
- [ ] Add more boats to `BOATS` as you share their photos (only the two real Luxury boats are listed now). Put photos in `assets/<boat-type>/` and never use boat names.
- [ ] Review the placeholder text in `boat_lux/index.html`: the hero tagline, the FAQ answers and the inclusions.
- [ ] Replace the sample `TESTIMONIALS` with real guest reviews.
- [ ] If you move to a custom domain, update `<link rel="canonical">` and the `og:image` URLs.

---

## Browser support

Works in current versions of Chrome, Edge, Firefox and Safari, including mobile. The popups use the native `<dialog>` element.

---

## Photo credits

- **Pexels** ([licence](https://www.pexels.com/license/): free commercial use, no attribution required):
  - `backwaters/backwaters-calm-canal.jpg`: [Stijn Dijkstra](https://www.pexels.com/photo/29988973/)
  - `backwaters/backwaters-palms-lake.jpg`: [Pexels 15475604](https://www.pexels.com/photo/15475604/)
  - `backwaters/backwaters-calm-lake-canoe.jpg`: [Pexels 20214389](https://www.pexels.com/photo/20214389/)
  - `backwaters/blue-horizon-sea.jpg`: [Pexels 8925927](https://www.pexels.com/photo/8925927/)
  - `backwaters/greenery-canal-bridge.jpg`: [Pexels 17870090](https://www.pexels.com/photo/17870090/)
  - `backwaters/greenery-paddy-palms.jpg`: [Pexels 12518599](https://www.pexels.com/photo/12518599/)
  - `experiences/kayaking-lake.jpg`: [Pexels 37908952](https://www.pexels.com/photo/37908952/)
  - `experiences/canoe-calm-lake.jpg`: [Pexels 20830783](https://www.pexels.com/photo/20830783/)
  - `experiences/speedboat-alappuzha.jpg`: [Pexels 36025365](https://www.pexels.com/photo/36025365/)
  - `experiences/motorboat-backwaters.jpg`: [Pexels 15612478](https://www.pexels.com/photo/15612478/)
  - `experiences/fishing-boat.jpg`: [Pexels 11500437](https://www.pexels.com/photo/11500437/)
- **Wikimedia Commons, CC BY 4.0 (credit required, shown in the footer of both versions):**
  - `experiences/shikara-canal.jpg`: "Kerala backwaters, Boat, India" by Vyacheslav Argenberg ([source](https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Boat,_India.jpg))
- All photos in `assets/luxury/` and `assets/luxury-jacuzzi/` belong to the business.
- No random placeholder images are used anywhere. Alappuzha is flat backwater country, so don't use photos with hills or mountains.
