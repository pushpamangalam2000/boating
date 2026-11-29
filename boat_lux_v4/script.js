/* =========================================================
   Alappuzha Backwater Escapes – site script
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
  businessName: "Alappuzha Backwater Escapes",
  shortName: "Alappuzha Backwater Escapes",
  whatsappNumber: "919876543210", // international format, NO "+" or spaces
  phone: "+91 98765 43210",
  email: "hello@example.com",
  location: "Finishing Point, Punnamada, Alappuzha, Kerala 688013",
  mapQuery: "Alappuzha Boat Jetty, Kerala", // what the footer map searches for
  generalMessage: "Hi, I'd like to know more about your houseboats.",
  heroImage: "../assets/backwaters/blue-horizon-sea.jpg",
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
    id: "luxury-upperdeck",
    name: "Luxury Upper-Deck Houseboat",
    category: "Luxury",
    bedrooms: 2,
    guests: 6,        // overnight capacity
    dayGuests: 10,    // day cruise capacity
    idealFor: "Families & small groups",
    description: "A bright, modern two-level houseboat with green velvet lounges, cane-backed dining chairs, a sunlit sit-out and an open upper deck where breakfast comes with a view across Vembanad Lake.",
    features: ["ac", "bath", "deck", "chef", "meals", "sunset"],
    images: [
      "../assets/luxury-upperdeck/luxury-upperdeck-exterior-lake.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-living-dining-lake-view.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-deck-dining-lake-view.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-bedroom-tea-tray.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-living-sofa.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-dining-table.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-sit-out-lounge.jpg",
      "../assets/luxury-upperdeck/luxury-upperdeck-bathroom.jpg",
    ],
  },];

/* ---------- 4. ACTIVITIES ---------- */
const ACTIVITIES = [
  { id: "shikara",   name: "Shikara Ride",               duration: "1 – 3 hrs",      image: "../assets/experiences/shikara-canal.jpg",   description: "A canopied canal cruise through narrow waterways too small for houseboats." },
  { id: "kayak",     name: "Village Canal Kayaking",     duration: "3 hrs",          image: "../assets/experiences/kayaking-lake.jpg",description: "Paddle silent canals at dawn and spot kingfishers, herons and village life." },
  { id: "speedboat", name: "Speed Boat Ride",            duration: "30 min",         image: "../assets/experiences/speedboat-alappuzha.jpg",     description: "A fast ride across the open water of Vembanad Lake, past fishing nets and islands." },
  { id: "fishing",   name: "Traditional Fishing Trip",   duration: "2 – 3 hrs",      image: "../assets/experiences/fishing-boat.jpg",   description: "Cast nets and lines with local fishermen, then have your catch cooked Kerala-style." },
];

/* ---------- 5. GALLERY: real photos only (our boats + Alappuzha backwaters) ---------- */
const GALLERY = [
  { src: "../assets/luxury/luxury-exterior-dusk.jpg",                 alt: "Houseboat glowing at dusk on Vembanad Lake" },
  { src: "../assets/backwaters/backwaters-calm-canal.jpg",            alt: "Palms reflected in a calm backwater canal" },
  { src: "../assets/luxury/luxury-living-lounge.jpg",                 alt: "Living lounge with panoramic windows" },
  { src: "../assets/backwaters/backwaters-palms-lake.jpg",            alt: "Coconut palms along the lake shore" },
  { src: "../assets/luxury-jacuzzi/luxury-jacuzzi-jacuzzi-bathtub.jpg", alt: "Jacuzzi bath with rose petals" },
  { src: "../assets/backwaters/backwaters-calm-lake-canoe.jpg",       alt: "A lone canoe on the still lake" },
  { src: "../assets/luxury-upperdeck/luxury-upperdeck-deck-dining-lake-view.jpg", alt: "Upper-deck table looking out over the lake" },
  { src: "../assets/luxury-jacuzzi/luxury-jacuzzi-lounge-wicker-chairs.jpg", alt: "Wicker lounge with lake views" },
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
          <span class="avatar" aria-hidden="true">${esc(t.name.replace(/^The /, "").charAt(0))}</span>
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
   Enquiry form (short): type → category or activity → date,
   adults, optional name. Opens WhatsApp with the message.
   ========================================================= */
const form = () => $("#enquiryForm");

function initForm() {
  const f = form();
  $("#fCategory").innerHTML =
    `<option value="">Any category – please suggest</option>` +
    CATEGORIES.map((c) => `<option>${c}</option>`).join("");
  $("#fActivity").innerHTML =
    `<option value="">Choose an activity</option>` +
    ACTIVITIES.map((a) => `<option value="${a.id}">${esc(a.name)}</option>`).join("");

  // Dates can't be in the past
  const t = new Date();
  const today = new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("#fDateFrom").min = today;
  $("#fDateTo").min = today;
  // "To" can't be before "From"
  $("#fDateFrom").addEventListener("change", () => { $("#fDateTo").min = $("#fDateFrom").value || today; });

  $$('input[name="type"]', f).forEach((r) => r.addEventListener("change", updateFormGroups));
  f.addEventListener("input", (e) => clearError(e.target));
  f.addEventListener("change", (e) => clearError(e.target));
  f.addEventListener("submit", onSubmit);
  updateFormGroups();
}

/* Show only the fields for the chosen type (hidden fields are disabled) */
function updateFormGroups() {
  const type = form().type.value;
  $$("[data-group]", form()).forEach((g) => {
    const on = g.dataset.group === type;
    g.hidden = !on;
    $$("input, select", g).forEach((i) => (i.disabled = !on));
  });
}

/* Called by every "Enquire" button: boats pre-select their category only */
function prefillBoat(id) {
  const boat = findBoat(id);
  if (!boat) return;
  form().type.value = "houseboat";
  updateFormGroups();
  $("#fCategory").value = boat.category;
  goToForm("#fDateFrom");
}

function prefillActivity(id) {
  if (!findActivity(id)) return;
  form().type.value = "activity";
  updateFormGroups();
  $("#fActivity").value = id;
  goToForm("#fDateFrom");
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
  const errors = [];
  if (f.type.value === "activity" && !f.activity.value) errors.push([f.activity, "Please choose an activity."]);
  if (!f.dateFrom.value) errors.push([f.dateFrom, "Please pick a start date."]);
  else if (f.dateTo.value && f.dateTo.value < f.dateFrom.value) errors.push([f.dateTo, "End date is before the start date."]);
  if (!(Number(f.adults.value) >= 1)) errors.push([f.adults, "At least 1 adult."]);
  errors.forEach(([input, msg]) => setError(input, msg));
  if (errors.length) errors[0][0].focus();
  return errors.length === 0;
}

/* ---- Build WhatsApp message ---- */
function fmtDate(value) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function buildMessage() {
  const f = form();
  const adults = Number(f.adults.value);
  const name = f.name.value.trim();
  const L = [`🛶 *New Enquiry – ${CONFIG.shortName}*`, ""];
  if (name) L.push(`👤 Name: ${name}`);
  if (f.type.value === "houseboat") {
    L.push(`🏠 Houseboat: ${f.category.value ? `${f.category.value} category` : "Any category – please suggest"}`);
    L.push(`🌙 Cruise: ${f.cruise.value}`);
  } else {
    L.push(`🚣 Activity: ${findActivity(f.activity.value).name}`);
  }
  const from = fmtDate(f.dateFrom.value);
  const to = f.dateTo.value && f.dateTo.value !== f.dateFrom.value ? fmtDate(f.dateTo.value) : "";
  L.push(to ? `📅 Dates: ${from} → ${to}` : `📅 Date: ${from}`);
  L.push(`👥 Adults: ${adults}`);
  if (f.type.value === "houseboat" && f.beds.value) L.push(`🛏️ Bedrooms: ${f.beds.value}`);
  L.push("", "Please share availability and details. Thank you!");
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
  { label: "Fishing Trips",     icon: "i-pool",   activity: "fishing" },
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

/* ---------- 8. SHOWCASE carousel (About Us): one slide per houseboat type + experience ----------
   `boat` = an id from BOATS (buttons open details / enquire with its category),
   `activity` = an id from ACTIVITIES (button opens the enquiry with that activity). */
const SHOWCASE = [
  {
    group: "Houseboats", tab: "Signature", boat: "luxury-signature",
    image: "../assets/luxury/luxury-exterior-dusk.jpg",
    kicker: "Houseboat · Luxury Collection",
    title: "Signature Luxury Houseboat",
    text: "Three serene bedrooms, a glass-walled lounge that opens onto the lake and a rooftop deck made for long, golden evenings. Our flagship for honeymoons, anniversaries and families who want the very best of the backwaters.",
    meta: ["3 Bedrooms", "Private Jacuzzi", "Sunset Deck"],
  },
  {
    group: "Houseboats", tab: "Luxury Jacuzzi", boat: "luxury-jacuzzi",
    image: "../assets/luxury-jacuzzi/luxury-jacuzzi-lounge-wicker-chairs.jpg",
    kicker: "Houseboat · Luxury Collection",
    title: "Luxury Jacuzzi Houseboat",
    text: "Warm teak, woven wicker and wide lake windows, with a private dining room and a jacuzzi bath scattered with rose petals. Intimate enough for two, generous enough for a small family.",
    meta: ["2 Bedrooms", "6 Overnight · 10 Day Cruise", "Jacuzzi Bath"],
  },
  {
    group: "Houseboats", tab: "Luxury Upper-Deck", boat: "luxury-upperdeck",
    image: "../assets/luxury-upperdeck/luxury-upperdeck-exterior-lake.jpg",
    kicker: "Houseboat · Luxury Collection",
    title: "Luxury Upper-Deck Houseboat",
    text: "Light-filled and modern, with velvet sofas, cane dining chairs and an open upper deck above the water. Take your morning tea in bed, then breakfast on the deck as the lake wakes up around you.",
    meta: ["2 Bedrooms", "6 Overnight · 10 Day Cruise", "Open Upper Deck"],
  },  {
    group: "Experiences", tab: "Shikara", activity: "shikara",
    image: "../assets/experiences/shikara-canal.jpg",
    kicker: "Experience · 1 – 3 hrs",
    title: "Shikara Ride",
    text: "Slip into the narrow village canals where houseboats can't go. A canopied shikara glides past paddy fields, toddy shops and riverside homes: the quietest way to see how Kuttanad really lives.",
    meta: ["Village canals", "Private boat", "Morning or evening"],
  },
  {
    group: "Experiences", tab: "Speed Boat", activity: "speedboat",
    image: "../assets/experiences/speedboat-alappuzha.jpg",
    kicker: "Experience · 30 min",
    title: "Speed Boat Ride",
    text: "Trade stillness for spray. A fast run across the open expanse of Vembanad Lake, past fishing nets and island villages, with an experienced skipper at the wheel and life jackets for everyone.",
    meta: ["Vembanad Lake", "Trained skipper", "Life jackets"],
  },
  {
    group: "Experiences", tab: "Kayaking", activity: "kayak",
    image: "../assets/experiences/kayaking-lake.jpg",
    kicker: "Experience · 3 hrs",
    title: "Kayaking",
    text: "Paddle at your own rhythm through silent dawn waterways. Just you, the dip of the paddle and the call of the kingfisher, with a local guide who knows every turn of the canal.",
    meta: ["Sunrise trips", "Local guide", "Beginners welcome"],
  },
  {
    group: "Experiences", tab: "Fishing", activity: "fishing",
    image: "../assets/experiences/fishing-boat.jpg",
    kicker: "Experience · 2 – 3 hrs",
    title: "Traditional Fishing Trip",
    text: "Head out with local fishermen in a wooden country boat, learn to cast the nets the way it has been done for generations, and have your catch cooked Kerala-style back on board.",
    meta: ["Wooden country boat", "Local fishermen", "Cook your catch"],
  },
];

function initShowcase() {
  const stage = $("#showcaseStage");
  if (!stage) return;
  const tabs = $("#showcaseTabs");
  const bar = $("#scBar");
  const count = $("#scCount");
  const DURATION = 7000;
  let index = 0, timer, startedAt;

  // Tabs grouped under "Houseboats" and "Experiences"
  const groups = [...new Set(SHOWCASE.map((s) => s.group))];
  tabs.innerHTML = groups.map((g) => `
    <div class="showcase__group"><span class="showcase__group-label">${g}</span>
      ${SHOWCASE.map((s, i) => s.group === g
        ? `<button class="showcase__tab" role="tab" data-i="${i}" aria-controls="sc-${i}">${esc(s.tab)}</button>` : "").join("")}
    </div>`).join("");

  stage.innerHTML = SHOWCASE.map((s, i) => `
    <article class="showcase__slide" id="sc-${i}" role="tabpanel" aria-roledescription="slide" aria-label="${i + 1} of ${SHOWCASE.length}">
      <div class="showcase__media"><img src="${s.image}" alt="${esc(s.title)}" loading="lazy"></div>
      <div class="showcase__body">
        <p class="showcase__kicker">${esc(s.kicker)}</p>
        <h3 class="showcase__title">${esc(s.title)}</h3>
        <p class="showcase__text">${esc(s.text)}</p>
        <ul class="showcase__meta">${s.meta.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
        <div class="showcase__actions">
          ${s.boat
            ? `<button class="btn btn--wa btn--sm" data-action="enquire-boat" data-id="${s.boat}">${icon("i-whatsapp")} Enquire</button>
               <button class="link-arrow" data-action="details" data-id="${s.boat}">View details</button>`
            : `<button class="btn btn--wa btn--sm" data-action="enquire-activity" data-id="${s.activity}">${icon("i-whatsapp")} Enquire</button>`}
        </div>
      </div>
    </article>`).join("");

  const slides = $$(".showcase__slide", stage);
  const tabBtns = $$(".showcase__tab", tabs);

  const go = (i) => {
    index = (i + SHOWCASE.length) % SHOWCASE.length;
    slides.forEach((s, j) => { s.classList.toggle("is-active", j === index); s.setAttribute("aria-hidden", j !== index); });
    tabBtns.forEach((b) => b.setAttribute("aria-selected", Number(b.dataset.i) === index));
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(SHOWCASE.length).padStart(2, "0")}`;
    restartBar();
  };
  const restartBar = () => {
    bar.style.transition = "none"; bar.style.width = "0";
    if (prefersReducedMotion || !timer) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      bar.style.transition = `width ${DURATION}ms linear`; bar.style.width = "100%";
    }));
  };
  const start = () => {
    if (prefersReducedMotion) return;
    stop(); timer = setInterval(() => go(index + 1), DURATION); restartBar();
  };
  const stop = () => { clearInterval(timer); timer = null; bar.style.transition = "none"; bar.style.width = "0"; };

  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) { go(Number(b.dataset.i)); start(); } });
  $("#scPrev").addEventListener("click", () => { go(index - 1); start(); });
  $("#scNext").addEventListener("click", () => { go(index + 1); start(); });

  const wrap = $("#showcase");
  wrap.addEventListener("mouseenter", stop);
  wrap.addEventListener("mouseleave", start);
  wrap.addEventListener("focusin", stop);
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  });

  let x0 = null;
  stage.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); start(); }
    x0 = null;
  });

  go(0);
  // Only start auto-play once the carousel scrolls into view
  new IntersectionObserver((en, obs) => { if (en[0].isIntersecting) { start(); obs.disconnect(); } }, { threshold: 0.3 }).observe(wrap);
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
  initShowcase();
  renderActivities();
  renderGallery();
  initGallery();
  initDialogs();
  initTestimonials();
  initForm();
  initActions();
  initReveal();
});
