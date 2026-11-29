/* =========================================================
   Alleppey Houseboats – site script
   ---------------------------------------------------------
   1. CONFIG       → business name, WhatsApp number, phone, location
   2. FEATURES     → icon + label for every boat feature
   3. BOATS        → houseboat fleet (add / edit boats here)
   4. ACTIVITIES   → boating experiences
   5. GALLERY      → gallery photos
   6. TESTIMONIALS → guest reviews
   Everything below the data section is rendering + behaviour.
   ========================================================= */

/* ---------- 1. CONFIG: edit these before going live ---------- */
const CONFIG = {
  businessName: "Alleppey Backwater Houseboats",
  shortName: "Backwater Houseboats",
  whatsappNumber: "919876543210", // international format, NO "+" or spaces
  phone: "+91 98765 43210",
  email: "hello@example.com",
  location: "Finishing Point, Punnamada, Alappuzha, Kerala 688013",
  mapQuery: "Alappuzha Boat Jetty, Kerala", // what the footer map searches for
  generalMessage: "Hi, I'd like to know more about your houseboats.",
  heroImage: "../assets/backwaters/backwaters-palms-canal.jpg",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
};

/* Placeholder image helper. Replace image URLs with your own photos,
   e.g. "../assets/boat2/boat2-exterior.jpg" (shared assets folder at the repo root). */
const ph = (seed, w = 900, h = 675) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

/* ---------- 2. FEATURES: key → label + icon (icons are in index.html sprite) ---------- */
const FEATURES = {
  ac:       { label: "AC bedrooms",          icon: "i-ac" },
  bath:     { label: "Attached bathrooms",   icon: "i-bath" },
  deck:     { label: "Upper deck",           icon: "i-deck" },
  lounge:   { label: "Glass-walled lounge",  icon: "i-lounge" },
  wifi:     { label: "Wi-Fi",                icon: "i-wifi" },
  tv:       { label: "TV",                   icon: "i-tv" },
  chef:     { label: "Private chef",         icon: "i-chef" },
  meals:    { label: "Kerala meals included", icon: "i-meal" },
  jacuzzi:  { label: "Jacuzzi",              icon: "i-pool" },
  pool:     { label: "Private pool",         icon: "i-pool" },
  sunset:   { label: "Sunset deck",          icon: "i-sunset" },
};

/* Category order used for the filter tabs and form dropdown.
   Rename these to match your fleet (also update each boat's `category`). */
const CATEGORIES = ["Luxury", "Premium", "Deluxe", "Budget"];

/* Default included / excluded lists. A boat can override them with its own. */
const DEFAULT_INCLUDED = [
  "Welcome drink on arrival",
  "Lunch, evening tea & snacks, dinner, breakfast",
  "Dedicated crew & chef",
  "AC in bedrooms (9 PM – 6 AM)",
  "Drinking water & cruise fuel",
  "Life jackets for all guests",
];
const DEFAULT_EXCLUDED = [
  "Alcoholic beverages",
  "Pickup & drop (available on request)",
  "Special decorations / cake",
  "Personal expenses & tips",
];

/* ---------- 3. BOATS: add, remove or edit boats here ---------- */
const BOATS = [
  {
    id: "luxury-signature",
    name: "Signature Luxury Houseboat",
    category: "Luxury",
    bedrooms: 3,
    guests: 6,
    idealFor: "Honeymoons & anniversaries",
    description: "Our flagship luxury houseboat: three bedrooms with a glass-walled lounge, rooftop sunset deck and a private jacuzzi under the stars.",
    features: ["ac", "bath", "deck", "lounge", "wifi", "tv", "chef", "meals", "jacuzzi", "sunset"],
    images: ["../assets/luxury/luxury-exterior-dusk.jpg", "../assets/luxury/luxury-living-lounge.jpg", "../assets/luxury/luxury-bedroom.jpg", "../assets/luxury/luxury-daybed-lake-view.jpg", "../assets/luxury/luxury-dining-nook.jpg", "../assets/luxury/luxury-bathroom-jacuzzi.jpg"],
    included: [...DEFAULT_INCLUDED, "Jacuzzi use", "24-hour AC"],
  },
  {
    id: "luxury-jacuzzi",
    name: "Luxury Jacuzzi Houseboat",
    category: "Luxury",
    bedrooms: 2,
    guests: 6,        // overnight capacity
    dayGuests: 10,    // day cruise capacity (optional field)
    idealFor: "Couples, small families & premium travellers",
    description: "A warm, handcrafted luxury houseboat with teak interiors, wicker lounges framed by wide lake windows, a private dining room and a jacuzzi bath scattered with rose petals.",
    features: ["ac", "bath", "jacuzzi", "lounge", "chef", "meals", "sunset"],
    images: [
      "../assets/luxury-jacuzzi/luxury-jacuzzi-living-dining.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-bedroom.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-jacuzzi-bathtub.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-lounge-wicker-chairs.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-front-lounge-helm.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-sunset-lounge-guests.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-bedroom-wide.jpg",
      "../assets/luxury-jacuzzi/luxury-jacuzzi-dining-family.jpg",
    ],
    included: [...DEFAULT_INCLUDED, "Jacuzzi use"],
  },
  {
    id: "emerald-crown",
    name: "Luxury Pool Houseboat",
    category: "Luxury",
    bedrooms: 4,
    guests: 8,
    idealFor: "Families & celebrations",
    description: "A two-level floating villa with a heated plunge pool, a big dining hall and four king-size suites, built for families and celebrations.",
    features: ["ac", "bath", "deck", "lounge", "wifi", "tv", "chef", "meals", "pool", "sunset"],
    images: [ph("emerald-crown-1"), ph("emerald-crown-2"), ph("emerald-crown-3"), ph("emerald-crown-4")],
    included: [...DEFAULT_INCLUDED, "Private pool", "24-hour AC", "Evening cocktails (non-alcoholic)"],
  },
  {
    id: "vembanad-pearl",
    name: "Luxury Honeymoon Houseboat",
    category: "Luxury",
    bedrooms: 2,
    guests: 4,
    idealFor: "Honeymoons",
    description: "An intimate honeymoon houseboat with a canopy bed, a floor-to-ceiling glass suite and a candlelit dinner on the top deck.",
    features: ["ac", "bath", "deck", "lounge", "wifi", "tv", "chef", "meals", "jacuzzi", "sunset"],
    images: [ph("vembanad-pearl-1"), ph("vembanad-pearl-2"), ph("vembanad-pearl-3")],
    included: [...DEFAULT_INCLUDED, "Honeymoon flower decoration", "Candlelight dinner"],
  },
  {
    id: "grand-kettuvallam",
    name: "Premium Grand Houseboat",
    category: "Premium",
    bedrooms: 6,
    guests: 14,
    idealFor: "Corporate groups & reunions",
    description: "Our largest boat, with six bedrooms, a 30-seat upper deck and a sound system. Ideal for corporate groups and big family reunions.",
    features: ["ac", "bath", "deck", "lounge", "wifi", "tv", "chef", "meals", "sunset"],
    images: [ph("grand-kettu-1"), ph("grand-kettu-2"), ph("grand-kettu-3"), ph("grand-kettu-4")],
  },
  {
    id: "golden-teak",
    name: "Premium Teak Houseboat",
    category: "Premium",
    bedrooms: 3,
    guests: 6,
    idealFor: "Families & friends",
    description: "Traditional teak interiors with modern comforts, a covered upper deck and wide windows looking out over the paddy fields.",
    features: ["ac", "bath", "deck", "lounge", "wifi", "tv", "chef", "meals", "sunset"],
    images: [ph("golden-teak-1"), ph("golden-teak-2"), ph("golden-teak-3")],
  },
  {
    id: "kuttanad-breeze",
    name: "Premium Family Houseboat",
    category: "Premium",
    bedrooms: 5,
    guests: 10,
    idealFor: "Large families",
    description: "Five airy bedrooms and a long open lounge. It cruises deep into Kuttanad's rice bowl villages.",
    features: ["ac", "bath", "deck", "wifi", "tv", "chef", "meals", "sunset"],
    images: [ph("kuttanad-breeze-1"), ph("kuttanad-breeze-2"), ph("kuttanad-breeze-3"), ph("kuttanad-breeze-4")],
  },
  {
    id: "palm-grove",
    name: "Deluxe Two-Bedroom Houseboat",
    category: "Deluxe",
    bedrooms: 2,
    guests: 4,
    idealFor: "Couples & small families",
    description: "A cosy two-bedroom houseboat with a sit-out at the front, great for couples travelling together or a small family.",
    features: ["ac", "bath", "tv", "chef", "meals", "sunset"],
    images: [ph("palm-grove-1"), ph("palm-grove-2"), ph("palm-grove-3")],
  },
  {
    id: "lotus-bay",
    name: "Deluxe Couples Houseboat",
    category: "Deluxe",
    bedrooms: 1,
    guests: 2,
    idealFor: "Couples",
    description: "A charming one-bedroom kettuvallam for couples: a private deck, home-style Kerala food and quiet village canals.",
    features: ["ac", "bath", "deck", "chef", "meals", "sunset"],
    images: [ph("lotus-bay-1"), ph("lotus-bay-2"), ph("lotus-bay-3")],
  },
  {
    id: "village-ripple",
    name: "Classic One-Bedroom Houseboat",
    category: "Budget",
    bedrooms: 1,
    guests: 2,
    idealFor: "Couples & solo travellers",
    description: "A simple, clean and authentic houseboat. All the backwater magic, with honest home-cooked meals.",
    features: ["ac", "bath", "chef", "meals"],
    images: [ph("village-ripple-1"), ph("village-ripple-2"), ph("village-ripple-3")],
    excluded: [...DEFAULT_EXCLUDED, "TV / Wi-Fi"],
  },
  {
    id: "paddy-song",
    name: "Classic Two-Bedroom Houseboat",
    category: "Budget",
    bedrooms: 2,
    guests: 5,
    idealFor: "Small groups & backpackers",
    description: "A two-bedroom budget boat with a breezy front lounge. A great-value overnight stay for small groups and backpackers.",
    features: ["ac", "bath", "chef", "meals", "sunset"],
    images: [ph("paddy-song-1"), ph("paddy-song-2"), ph("paddy-song-3")],
    excluded: [...DEFAULT_EXCLUDED, "TV / Wi-Fi"],
  },
];

/* ---------- 4. ACTIVITIES ---------- */
const ACTIVITIES = [
  { id: "shikara",   name: "Shikara Ride",               duration: "1 – 3 hrs",      image: ph("shikara-ride", 900, 600),   description: "A canopied canal cruise through narrow waterways too small for houseboats." },
  { id: "day-cruise", name: "Day Cruise Houseboat",      duration: "11 AM – 5 PM",   image: ph("day-cruise", 900, 600),     description: "A full day on the lake with a Kerala lunch on board, tea and snacks, back by sunset." },
  { id: "overnight", name: "Overnight Houseboat Stay",   duration: "12 PM – 9 AM",   image: ph("overnight-stay", 900, 600), description: "Cruise, anchor by a village, enjoy dinner under the stars and wake to misty mornings." },
  { id: "sunset",    name: "Sunset Cruise",              duration: "4 – 6:30 PM",    image: ph("sunset-cruise", 900, 600),  description: "Golden-hour views over Vembanad Lake with chai and banana fritters." },
  { id: "kayak",     name: "Village Canal Kayaking",     duration: "3 hrs",          image: ph("kayaking-kerala", 900, 600),description: "Paddle silent canals at dawn and spot kingfishers, herons and village life." },
  { id: "canoe",     name: "Country Canoe Village Tour", duration: "2 – 3 hrs",      image: ph("country-canoe", 900, 600),  description: "A hand-rowed wooden canoe tour with stops at a toddy shop and coir makers." },
  { id: "speedboat", name: "Speed Boat Ride",            duration: "30 min",         image: ph("speed-boat", 900, 600),     description: "A fast ride across the open water of Vembanad Lake, past fishing nets and islands." },
  { id: "motorboat", name: "Motor Boat Group Cruise",    duration: "2 – 4 hrs",      image: ph("motor-boat", 900, 600),     description: "A private motor boat for groups of up to 20. Pick your own route and stops." },
  { id: "jetski",    name: "Jet Ski Ride",               duration: "15 – 30 min",    image: ph("jet-ski", 900, 600),        description: "A thrilling ride on open lake water with a trained instructor and full safety gear." },
  { id: "pedalboat", name: "Pedal Boating",              duration: "30 – 60 min",    image: ph("pedal-boat", 900, 600),     description: "An easy, relaxed paddle by the lakeside, perfect for families with children." },
  { id: "fishing",   name: "Traditional Fishing Trip",   duration: "2 – 3 hrs",      image: ph("fishing-trip", 900, 600),   description: "Cast nets and lines with local fishermen, then have your catch cooked Kerala-style." },
  { id: "birding",   name: "Bird Watching Cruise",       duration: "6 – 9 AM",       image: ph("bird-watching", 900, 600),  description: "A quiet dawn cruise to spot kingfishers, egrets, cormorants and migratory birds." },
  { id: "village",   name: "Village Walk & Coir Making", duration: "2 hrs",          image: ph("village-walk", 900, 600),   description: "Walk island paths, watch coir rope-making and toddy tapping, and meet local families." },
  { id: "cooking",   name: "Kerala Cooking Class",       duration: "1.5 hrs",        image: ph("cooking-class", 900, 600),  description: "Cook karimeen, appam and coconut curries with the onboard chef, then enjoy your meal." },
];

/* ---------- 5. GALLERY (vary the height for the masonry look) ---------- */
const GALLERY = [
  { src: "../assets/luxury/luxury-exterior-dusk.jpg", alt: "Houseboat glowing at dusk on Vembanad Lake" },
  { src: ph("gal-2", 800, 560),  alt: "Paddy fields along the canal" },
  { src: "../assets/luxury/luxury-guests-lounge.jpg", alt: "Guests relaxing in the lounge" },
  { src: ph("gal-4", 800, 1100), alt: "Coconut palms reflected in still water" },
  { src: "../assets/luxury/luxury-living-lounge.jpg", alt: "Living lounge with panoramic windows" },
  { src: ph("gal-6", 800, 900),  alt: "Shikara boat in a narrow canal" },
  { src: ph("gal-7", 800, 560),  alt: "Chinese fishing nets at dawn" },
  { src: "../assets/luxury/luxury-bedroom.jpg", alt: "Luxury houseboat bedroom" },
  { src: ph("gal-9", 800, 700),  alt: "Kayaking through a village canal" },
  { src: ph("gal-10", 800, 900), alt: "Village life on the riverbank" },
  { src: "../assets/luxury/luxury-dining-nook.jpg", alt: "Dining nook overlooking the lake" },
  { src: ph("gal-12", 800, 1000),alt: "Misty morning on Vembanad Lake" },
];

/* ---------- 6. TESTIMONIALS ---------- */
const TESTIMONIALS = [
  { name: "Ananya & Rahul", from: "Bengaluru · Honeymoon", rating: 5, text: "Our honeymoon houseboat was pure magic. The crew decorated our room with flowers, the karimeen fry was unforgettable and the sunset from the top deck made us speechless." },
  { name: "Mark Thompson",   from: "London, UK",            rating: 5, text: "Booking over WhatsApp was effortless. Our captain took us through tiny village canals I'd never have found on my own. The best 24 hours of our India trip." },
  { name: "The Menon Family", from: "Dubai · Family reunion", rating: 5, text: "Fourteen of us on the six-bedroom houseboat and it never felt crowded. Grandma loved the Kerala sadya. Pickup from Kochi was on time and very smooth." },
  { name: "Priya Sharma",    from: "Delhi",                 rating: 4, text: "Lovely day cruise with very warm and polite staff. The food was home-style and delicious. Go in winter if you can, the weather is perfect." },
  { name: "Lukas & Eva",     from: "Munich, Germany",       rating: 5, text: "Kayaking at sunrise followed by a shikara ride was our favourite day in Kerala. Calm, green and full of birds. Highly recommended." },
];

/* =========================================================
   Helpers
   ========================================================= */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const icon = (id, cls = "icon") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waLink = (text) => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
const findBoat = (id) => BOATS.find((b) => b.id === id);
/* "Up to 6 guests", or "6 overnight · 10 day cruise" when a day capacity is set */
const guestText = (b) => (b.dayGuests ? `${b.guests} overnight · ${b.dayGuests} day cruise` : `Up to ${b.guests} guests`);
const findActivity = (id) => ACTIVITIES.find((a) => a.id === id);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   Config → DOM (text, links, map)
   ========================================================= */
function applyConfig() {
  $$("[data-config]").forEach((el) => {
    const value = CONFIG[el.dataset.config];
    if (value) el.textContent = value;
  });
  $$("[data-config-href]").forEach((el) => {
    const kind = el.dataset.configHref;
    const value = CONFIG[el.dataset.config];
    el.href = kind === "tel" ? `tel:${value.replace(/\s/g, "")}` : `${kind}:${value}`;
  });
  $$("[data-wa-general]").forEach((el) => (el.href = waLink(CONFIG.generalMessage)));
  $$("[data-social]").forEach((el) => (el.href = CONFIG.social[el.dataset.social] || "#"));
  $("#heroBg").style.backgroundImage = `url("${CONFIG.heroImage}")`;
  $("#mapFrame").src = `https://www.google.com/maps?q=${encodeURIComponent(CONFIG.mapQuery)}&output=embed`;
  $("#year").textContent = new Date().getFullYear();
}

/* =========================================================
   Header: sticky style, mobile menu, active link
   ========================================================= */
function initHeader() {
  const header = $("#siteHeader");
  const toggle = $("#navToggle");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  // Highlight the nav link of the section in view
  const links = $$("#nav a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  links.forEach((l) => {
    const section = $(l.getAttribute("href"));
    if (section) observer.observe(section);
  });
}

/* =========================================================
   Houseboats: filters + cards
   ========================================================= */
let activeCategory = "All";

function renderFilters() {
  const cats = ["All", ...CATEGORIES.filter((c) => BOATS.some((b) => b.category === c))];
  $("#boatFilters").innerHTML = cats
    .map((c) => {
      const count = c === "All" ? BOATS.length : BOATS.filter((b) => b.category === c).length;
      return `<button class="filter-btn" role="tab" aria-selected="${c === activeCategory}" data-category="${c}">${c}<span class="count">${count}</span></button>`;
    })
    .join("");
}

function boatCard(boat) {
  const shown = boat.features.slice(0, 5);
  const extra = boat.features.length - shown.length;
  return `
    <article class="boat-card is-entering">
      <div class="carousel" data-carousel>
        <span class="badge">${boat.category}</span>
        <div class="carousel__track" tabindex="0" aria-label="Photos of ${esc(boat.name)}">
          ${boat.images.map((src, i) => `<img src="${src}" alt="${esc(boat.name)} houseboat, photo ${i + 1}" loading="lazy" width="900" height="675">`).join("")}
        </div>
        <button class="carousel__btn carousel__btn--prev" aria-label="Previous photo" data-dir="-1">${icon("i-left")}</button>
        <button class="carousel__btn carousel__btn--next" aria-label="Next photo" data-dir="1">${icon("i-right")}</button>
        <div class="carousel__dots" aria-hidden="true">${boat.images.map((_, i) => `<span class="${i === 0 ? "is-active" : ""}"></span>`).join("")}</div>
      </div>
      <div class="boat-card__body">
        <div class="boat-card__title"><h3>${esc(boat.name)}</h3></div>
        <div class="boat-card__meta">
          <span>${icon("i-bed")} ${boat.bedrooms} Bedroom${boat.bedrooms > 1 ? "s" : ""}</span>
          <span>${icon("i-users")} ${guestText(boat)}</span>
        </div>
        <ul class="features">
          ${shown.map((f) => `<li>${icon(FEATURES[f].icon)}${FEATURES[f].label}</li>`).join("")}
          ${extra > 0 ? `<li class="more">+${extra} more</li>` : ""}
        </ul>
        ${boat.idealFor ? `<p class="ideal"><span>Ideal for</span>${esc(boat.idealFor)}</p>` : ""}
        <div class="boat-card__actions">
          <button class="link-arrow" data-action="details" data-id="${boat.id}">View Details</button>
          <button class="btn btn--wa btn--sm" data-action="enquire-boat" data-id="${boat.id}">${icon("i-whatsapp")} Enquire</button>
        </div>
      </div>
    </article>`;
}

function renderBoats() {
  const list = activeCategory === "All" ? BOATS : BOATS.filter((b) => b.category === activeCategory);
  $("#boatGrid").innerHTML = list.map(boatCard).join("");
  initCarousels($("#boatGrid"));
}

function initBoatFilters() {
  $("#boatFilters").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    $$(".filter-btn").forEach((b) => b.setAttribute("aria-selected", b === btn));
    renderBoats();
  });
}

/* Scroll-snap card carousels: buttons + dot sync */
function initCarousels(root) {
  $$("[data-carousel]", root).forEach((car) => {
    const track = $(".carousel__track", car);
    const dots = $$(".carousel__dots span", car);
    $$(".carousel__btn", car).forEach((btn) =>
      btn.addEventListener("click", () => {
        const max = track.scrollWidth - track.clientWidth;
        let next = track.scrollLeft + Number(btn.dataset.dir) * track.clientWidth;
        if (next > max + 2) next = 0;      // wrap to start
        if (next < -2) next = max;          // wrap to end
        track.scrollTo({ left: next });
      })
    );
    let ticking = false;
    track.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const i = Math.round(track.scrollLeft / track.clientWidth);
        dots.forEach((d, j) => d.classList.toggle("is-active", i === j));
        ticking = false;
      });
    }, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: track.clientWidth }); }
      if (e.key === "ArrowLeft")  { e.preventDefault(); track.scrollBy({ left: -track.clientWidth }); }
    });
  });
}

/* =========================================================
   Boat details modal
   ========================================================= */
function openBoatModal(id) {
  const boat = findBoat(id);
  if (!boat) return;
  const included = boat.included || DEFAULT_INCLUDED;
  const excluded = boat.excluded || DEFAULT_EXCLUDED;

  $("#boatModalBody").innerHTML = `
    <div class="modal__gallery">
      <img class="modal__main" id="modalMain" src="${boat.images[0]}" alt="${esc(boat.name)}, photo 1">
      <div class="modal__thumbs">
        ${boat.images.map((src, i) => `<button aria-label="Show photo ${i + 1}" aria-current="${i === 0}" data-src="${src}" data-i="${i + 1}"><img src="${src}" alt="" loading="lazy"></button>`).join("")}
      </div>
    </div>
    <div class="modal__info">
      <span class="modal__cat">${boat.category} Collection</span>
      <h2 id="boatModalTitle">${esc(boat.name)}</h2>
      <div class="boat-card__meta">
        <span>${icon("i-bed")} ${boat.bedrooms} bedroom${boat.bedrooms > 1 ? "s" : ""}</span>
        <span>${icon("i-users")} ${guestText(boat)}</span>
      </div>
      <p>${esc(boat.description)}</p>

      <h3 class="modal__h">Features</h3>
      <ul class="feature-list">
        ${boat.features.map((f) => `<li>${icon(FEATURES[f].icon)}${FEATURES[f].label}</li>`).join("")}
      </ul>

      <div class="inc-exc">
        <div class="inc">
          <h3 class="modal__h">Included</h3>
          <ul>${included.map((t) => `<li>${icon("i-check")}${esc(t)}</li>`).join("")}</ul>
        </div>
        <div class="exc">
          <h3 class="modal__h">Not included</h3>
          <ul>${excluded.map((t) => `<li>${icon("i-x")}${esc(t)}</li>`).join("")}</ul>
        </div>
      </div>

      <div class="modal__actions">
        ${boat.idealFor ? `<p class="ideal" style="border:0;padding:0;margin-bottom:20px"><span>Ideal for</span>${esc(boat.idealFor)}</p>` : ""}
        <button class="btn btn--wa btn--block" data-action="enquire-boat" data-id="${boat.id}">${icon("i-whatsapp")} Enquire on WhatsApp</button>
      </div>
    </div>`;

  const modal = $("#boatModal");
  modal.showModal();
  modal.scrollTop = 0;

  // Thumbnail → main image
  $$(".modal__thumbs button", modal).forEach((btn) =>
    btn.addEventListener("click", () => {
      const main = $("#modalMain");
      main.src = btn.dataset.src;
      main.alt = `${boat.name}, photo ${btn.dataset.i}`;
      $$(".modal__thumbs button", modal).forEach((b) => b.setAttribute("aria-current", b === btn));
    })
  );
}

/* Shared dialog behaviour: close button + click on backdrop */
function initDialogs() {
  $$("dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) return dlg.close();
      if (e.target === dlg && dlg.classList.contains("modal")) {
        // click landed on the backdrop area of the modal
        const r = dlg.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) dlg.close();
      }
    });
  });
}

/* =========================================================
   Activities
   ========================================================= */
function renderActivities() {
  $("#activityGrid").innerHTML = ACTIVITIES.map(
    (a) => `
    <article class="activity-card reveal">
      <div class="activity-card__img">
        <img src="${a.image}" alt="${esc(a.name)} in Alleppey" loading="lazy" width="900" height="600">
        <span class="activity-card__duration">${icon("i-clock")}${esc(a.duration)}</span>
      </div>
      <div class="activity-card__body">
        <h3>${esc(a.name)}</h3>
        <p>${esc(a.description)}</p>
        <div class="activity-card__foot">
          <button class="link-arrow" data-action="enquire-activity" data-id="${a.id}" aria-label="Enquire about ${esc(a.name)}">Enquire</button>
        </div>
      </div>
    </article>`
  ).join("");
}

/* =========================================================
   Gallery + lightbox
   ========================================================= */
let lbIndex = 0;

function renderGallery() {
  $("#galleryGrid").innerHTML = GALLERY.map(
    (g, i) => `<button data-index="${i}" aria-label="Open photo: ${esc(g.alt)}"><img src="${g.src}" alt="${esc(g.alt)}" loading="lazy"><span>${esc(g.alt)}</span></button>`
  ).join("");
}

function showLightbox(i) {
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  const g = GALLERY[lbIndex];
  // Request a larger version of the placeholder; for real photos just use g.src
  $("#lbImg").src = g.src.replace(/\/(\d+)\/(\d+)$/, (_, w, h) => `/${w * 1.6 | 0}/${h * 1.6 | 0}`);
  $("#lbImg").alt = g.alt;
  $("#lbCaption").textContent = `${g.alt} · ${lbIndex + 1} / ${GALLERY.length}`;
}

function initGallery() {
  const lb = $("#lightbox");
  $("#galleryGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-index]");
    if (!btn) return;
    showLightbox(Number(btn.dataset.index));
    lb.showModal();
  });
  $("#lbPrev").addEventListener("click", () => showLightbox(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLightbox(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
  });
}

/* =========================================================
   Testimonials carousel
   ========================================================= */
function initTestimonials() {
  const track = $("#testimonialTrack");
  const dotsWrap = $("#tDots");
  let index = 0;
  let timer;

  track.innerHTML = TESTIMONIALS.map(
    (t, i) => `
    <div class="testimonial" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${TESTIMONIALS.length}">
      <div class="testimonial__card">
        <div class="stars" aria-label="${t.rating} out of 5 stars">
          ${[1, 2, 3, 4, 5].map((n) => icon("i-star", `icon ${n > t.rating ? "off" : ""}`)).join("")}
        </div>
        <blockquote>${esc(t.text)}</blockquote>
        <div class="testimonial__who">
          <img src="${ph("guest-" + i, 120, 120)}" alt="" loading="lazy" width="48" height="48">
          <div><strong>${esc(t.name)}</strong><small>${esc(t.from)}</small></div>
        </div>
      </div>
    </div>`
  ).join("");

  dotsWrap.innerHTML = TESTIMONIALS.map((_, i) => `<button aria-label="Show testimonial ${i + 1}"></button>`).join("");
  const dots = $$("button", dotsWrap);

  const go = (i) => {
    index = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, j) => d.setAttribute("aria-current", j === index));
    $$(".testimonial", track).forEach((s, j) => s.setAttribute("aria-hidden", j !== index));
  };
  const start = () => { if (!prefersReducedMotion) { stop(); timer = setInterval(() => go(index + 1), 6000); } };
  const stop = () => clearInterval(timer);

  $("#tPrev").addEventListener("click", () => { go(index - 1); start(); });
  $("#tNext").addEventListener("click", () => { go(index + 1); start(); });
  dots.forEach((d, i) => d.addEventListener("click", () => { go(i); start(); }));

  const wrap = $("#testimonials-carousel");
  wrap.addEventListener("mouseenter", stop);
  wrap.addEventListener("mouseleave", start);
  wrap.addEventListener("focusin", stop);
  wrap.addEventListener("focusout", start);

  // Basic swipe support
  let x0 = null;
  track.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  track.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); start(); }
    x0 = null;
  });

  go(0);
  start();
}

/* =========================================================
   Smart enquiry form
   ========================================================= */
const form = () => $("#enquiryForm");

function initForm() {
  const f = form();

  // Category + boat dropdowns
  $("#fCategory").innerHTML = `<option value="">Any category</option>` + CATEGORIES.map((c) => `<option>${c}</option>`).join("");
  fillBoatOptions();
  $("#fCategory").addEventListener("change", () => fillBoatOptions());
  $("#fBoat").addEventListener("change", () => {
    const boat = findBoat($("#fBoat").value);
    if (boat) {
      $("#fBedrooms").value = String(boat.bedrooms);
      if (!$("#fCategory").value) { $("#fCategory").value = boat.category; fillBoatOptions(boat.id); }
    }
  });

  // Activity checkboxes
  $("#activityChecks").innerHTML = ACTIVITIES.map(
    (a) => `<label class="check"><input type="checkbox" name="activities" value="${a.id}"><span>${esc(a.name)}</span><small>${esc(a.duration)}</small></label>`
  ).join("");

  // Dates can't be in the past
  const today = new Date();
  const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $$('input[type="date"]', f).forEach((d) => (d.min = iso));

  // Show/hide groups by enquiry type
  $$('input[name="type"]', f).forEach((r) => r.addEventListener("change", updateFormGroups));
  // Day cruise → no nights; multi-day → at least 2
  $("#fCruise").addEventListener("change", updateNights);
  // Pickup → ask where from
  $$('input[name="pickup"]', f).forEach((r) =>
    r.addEventListener("change", () => ($("#pickupFromField").hidden = f.pickup.value !== "Yes"))
  );
  // Clear an error as soon as the field changes
  f.addEventListener("input", (e) => clearError(e.target));
  f.addEventListener("change", (e) => {
    clearError(e.target);
    if (e.target.name === "activities") $("#activityError").textContent = "";
  });

  f.addEventListener("submit", onSubmit);
  updateFormGroups();
  updateNights();
}

function fillBoatOptions(selectId) {
  const cat = $("#fCategory").value;
  const list = cat ? BOATS.filter((b) => b.category === cat) : BOATS;
  $("#fBoat").innerHTML =
    `<option value="">Any ${cat ? cat.toLowerCase() + " " : ""}houseboat – suggest one</option>` +
    list.map((b) => `<option value="${b.id}">${esc(b.name)} (${b.category}, ${b.bedrooms}BR)</option>`).join("");
  if (selectId) $("#fBoat").value = selectId;
}

function updateFormGroups() {
  const type = form().type.value;
  $$("[data-group]").forEach((g) => {
    const on = g.dataset.group === type;
    g.hidden = !on;
    g.disabled = !on; // disabled fieldsets are skipped by validation & FormData
  });
  $("#notesReq").hidden = type !== "custom";
}

function updateNights() {
  const cruise = $("#fCruise").value;
  $("#nightsField").hidden = cruise === "Day";
  const nights = $("#fNights");
  nights.min = cruise === "Multi-day" ? 2 : 1;
  if (cruise === "Multi-day" && Number(nights.value) < 2) nights.value = 2;
}

/* Called by every "Enquire" button on the site */
function prefillBoat(id) {
  const boat = findBoat(id);
  if (!boat) return;
  const f = form();
  f.type.value = "houseboat";
  updateFormGroups();
  $("#fCategory").value = boat.category;
  fillBoatOptions(boat.id);
  $("#fBedrooms").value = String(boat.bedrooms);
  goToForm("#fCheckin");
}

function prefillActivity(id) {
  const act = findActivity(id);
  if (!act) return;
  const f = form();
  // Day cruise / overnight are houseboat products, but we keep them as activities so the
  // customer's choice is preserved exactly as clicked.
  f.type.value = "activity";
  updateFormGroups();
  $$('input[name="activities"]', f).forEach((c) => { if (c.value === id) c.checked = true; });
  goToForm("#fActDate");
}

function goToForm(focusSel) {
  $("#enquire").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  setTimeout(() => $(focusSel)?.focus({ preventScroll: true }), prefersReducedMotion ? 0 : 700);
}

/* ---- Validation ---- */
function setError(input, msg) {
  const field = input.closest(".field");
  field.classList.add("has-error");
  const err = $(".error", field);
  if (err) err.textContent = msg;
  input.setAttribute("aria-invalid", "true");
}
function clearError(input) {
  const field = input.closest?.(".field");
  if (!field) return;
  field.classList.remove("has-error");
  const err = $(".error", field);
  if (err) err.textContent = "";
  input.removeAttribute("aria-invalid");
}

function validate() {
  const f = form();
  const type = f.type.value;
  const errors = [];
  const need = (input, msg) => { if (!input.value.trim()) errors.push([input, msg]); };

  need(f.name, "Please enter your name.");
  const digits = f.phone.value.replace(/\D/g, "");
  if (!digits) errors.push([f.phone, "Please enter your phone number."]);
  else if (digits.length < 10 || digits.length > 15) errors.push([f.phone, "Please enter a valid phone number."]);
  if (!(Number(f.adults.value) >= 1)) errors.push([f.adults, "At least 1 adult is required."]);

  if (type === "houseboat") need(f.checkin, "Please pick a check-in date.");
  if (type === "activity") {
    need(f.actDate, "Please pick a date.");
    if (!$$('input[name="activities"]:checked', f).length) {
      $("#activityError").textContent = "Please choose at least one activity.";
      errors.push([$('input[name="activities"]', f), null]);
    }
  }
  if (type === "custom") need(f.notes, "Tell us a little about the package you'd like.");

  $$(".field.has-error", f).forEach((el) => el.classList.remove("has-error"));
  errors.forEach(([input, msg]) => msg && setError(input, msg));
  if (errors.length) errors[0][0].focus();
  return errors.length === 0;
}

/* ---- Build WhatsApp message ---- */
function fmtDate(value) {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function buildMessage() {
  const f = form();
  const type = f.type.value;
  const L = [];
  const adults = Number(f.adults.value) || 0;
  const kids = Number(f.children.value) || 0;

  L.push(`🛶 *New Enquiry – ${CONFIG.shortName}*`, "");
  L.push(`👤 Name: ${f.name.value.trim()}`);
  L.push(`📞 Phone: ${f.phone.value.trim()}`);

  if (type === "houseboat") {
    const boat = findBoat(f.boat.value);
    L.push(boat
      ? `🏠 Houseboat: ${boat.name} (${boat.category}, ${boat.bedrooms}BR)`
      : `🏠 Houseboat: Any ${f.category.value ? f.category.value + " " : ""}boat – please suggest`);
    const cruise = f.cruise.value;
    const nights = Number(f.nights.value) || 1;
    L.push(cruise === "Day"
      ? `🌙 Cruise: Day cruise (11 AM – 5 PM)`
      : `🌙 Cruise: ${cruise} · ${nights} night${nights > 1 ? "s" : ""}`);
    L.push(`🛏️ Bedrooms: ${f.bedrooms.value}`);
    L.push(`📅 Check-in: ${fmtDate(f.checkin.value)}`);
  }

  if (type === "activity") {
    const names = $$('input[name="activities"]:checked', f).map((c) => findActivity(c.value).name);
    L.push(`🚣 Activities: ${names.join(", ")}`);
    L.push(`📅 Date: ${fmtDate(f.actDate.value)}`);
    L.push(`⏰ Time slot: ${f.slot.value}`);
  }

  if (type === "custom") {
    L.push(`✨ Enquiry: Custom package`);
    if (f.customDate.value) L.push(`📅 Start date: ${fmtDate(f.customDate.value)}`);
    if (f.customDays.value) L.push(`🗓️ Duration: ${f.customDays.value} day(s)`);
  }

  L.push(`👨‍👩‍👧 Guests: ${adults} adult${adults !== 1 ? "s" : ""}${kids ? `, ${kids} child${kids > 1 ? "ren" : ""}` : ""}`);
  const pickupFrom = f.pickupFrom.value.trim();
  L.push(`🚗 Pickup: ${f.pickup.value}${f.pickup.value === "Yes" && pickupFrom ? ` – from ${pickupFrom}` : ""}`);
  L.push(`🍛 Meals: ${f.meals.value}`);
  if (f.occasion.value) L.push(`🎉 Occasion: ${f.occasion.value}`);
  if (f.notes.value.trim()) L.push(`📝 Notes: ${f.notes.value.trim()}`);

  return L.join("\n");
}

function onSubmit(e) {
  e.preventDefault();
  if (!validate()) return;
  window.open(waLink(buildMessage()), "_blank", "noopener");
}

/* =========================================================
   Global click delegation for [data-action] buttons
   ========================================================= */
function initActions() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "details") openBoatModal(id);
    if (action === "enquire-boat") {
      const modal = $("#boatModal");
      if (modal.open) modal.close();
      prefillBoat(id);
    }
    if (action === "enquire-activity") prefillActivity(id);
  });
}

/* =========================================================
   Scroll reveal animations
   ========================================================= */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });
}

/* ---------- 7. SERVICES strip (quick links under the banner) ----------
   `activity` = an id from ACTIVITIES (opens the enquiry form pre-filled),
   or `href` = a section link. */
const SERVICES = [
  { label: "Houseboat Stays",   icon: "i-boat",   href: "#houseboats" },
  { label: "Shikara Rides",     icon: "i-boat",   activity: "shikara" },
  { label: "Kayaking",          icon: "i-paddle", activity: "kayak" },
  { label: "Speed Boating",     icon: "i-bolt",   activity: "speedboat" },
  { label: "Jet Ski",           icon: "i-bolt",   activity: "jetski" },
  { label: "Canoe Village Tours", icon: "i-paddle", activity: "canoe" },
  { label: "Sunset Cruises",    icon: "i-sunset", activity: "sunset" },
  { label: "Fishing Trips",     icon: "i-pool",   activity: "fishing" },
  { label: "Bird Watching",     icon: "i-sunset", activity: "birding" },
  { label: "Cooking Classes",   icon: "i-meal",   activity: "cooking" },
];

function renderServices() {
  const el = $("#servicesList");
  if (!el) return;
  el.innerHTML = SERVICES.map((s) =>
    s.href
      ? `<li><a class="service" href="${s.href}"><span class="service__icon">${icon(s.icon)}</span>${esc(s.label)}</a></li>`
      : `<li><button class="service" data-action="enquire-activity" data-id="${s.activity}"><span class="service__icon">${icon(s.icon)}</span>${esc(s.label)}</button></li>`
  ).join("");
}

/* =========================================================
   Boot
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initHeader();
  renderFilters();
  initBoatFilters();
  renderBoats();
  renderServices();
  renderActivities();
  renderGallery();
  initGallery();
  initDialogs();
  initTestimonials();
  initForm();
  initActions();
  initReveal();
});
