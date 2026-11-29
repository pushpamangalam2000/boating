# Prompt: Alleppey Houseboat & Backwater Tours Website

Build a modern, responsive, single-page website for an **Alappuzha (Alleppey) houseboat and backwater tour company**. It should introduce visitors to the Kerala backwaters, show our houseboats and boats by category, list the boating experiences we offer, and let customers send enquiries over **WhatsApp**. No backend is needed. Every enquiry opens WhatsApp with a pre-filled message.

## Brand and feel

- Calm, premium, nature-led look: deep backwater green, warm teak brown, cream, and a gold accent.
- Pair a serif heading font (e.g. Playfair Display) with a clean sans-serif body font (e.g. Inter).
- Use large photos, soft rounded cards, subtle scroll animations, and a mobile-first layout.
- Put the business name, WhatsApp number, phone and location in one config object at the top of the JS so they are easy to edit.

## Sections

### 1. Sticky header
Logo, nav links (Home, Houseboats, Boating, Why Alleppey, Gallery, Enquire), and a green "Chat on WhatsApp" button.

### 2. Hero
Full-screen photo or video of a houseboat on the backwaters at sunset. Headline: **"Drift Through the Heart of Kerala."** Short subtext and two buttons: "Explore Houseboats" and "Plan My Trip."

### 3. Intro / Why Alleppey
A short story about the "Venice of the East": Vembanad Lake, canals, paddy fields, village life and Kerala cuisine. Add 4 icon highlights: Private Crew & Chef, Traditional Kettuvallam, Overnight Stays, Safe & Licensed.

### 4. Houseboat listings by category
Tab or filter buttons for **All / Luxury / Deluxe / Premium / Budget**. Each card shows:

- A photo carousel (3–4 images)
- Name, category badge, and bedroom count (1–6 BR)
- A feature list with icons: AC bedrooms, attached bathrooms, upper deck, glass-walled lounge, Wi-Fi, TV, private chef, Kerala meals included, jacuzzi or pool (luxury only), sunset deck
- Capacity (guests) and a "Starting from ₹X / night" price
- Two buttons:
  - **View Details**: opens a modal with a full gallery, all features, and what's included or excluded
  - **Enquire on WhatsApp**: opens the enquiry form with this boat already selected

Store all boats in one JS array of objects so boats can be added or edited without touching the HTML. Seed it with 8–10 sample boats across the categories, using placeholder images.

### 5. Boating experiences
A grid of the activities we offer. Each card has a photo, duration, short description, price, and an "Enquire" button:

- Shikara ride (canal cruise)
- Day cruise houseboat (11 AM – 5 PM)
- Overnight houseboat stay
- Sunset cruise
- Kayaking through village canals
- Country canoe village tour
- Speed boat ride on Vembanad Lake
- Motor boat / private group cruise

### 6. Gallery
A masonry photo grid with a lightbox.

### 7. Smart enquiry form (key feature)
The form fields change based on what the customer picks:

- **Enquiry type:** Houseboat stay / Boating activity / Custom package
- **If houseboat:** category, specific boat (dropdown filtered by category), cruise type (Day / Overnight / Multi-day), number of bedrooms, check-in date, nights
- **If boating activity:** pick one or more activities (checkboxes), preferred date, time slot
- **Always:** name, phone, number of adults and children, pickup needed (yes/no), meal preference (Veg / Non-veg / Kerala special), special occasion (honeymoon, birthday, anniversary, corporate), and extra notes

On submit, validate the required fields. Then build a neatly formatted WhatsApp message with emojis and line breaks, for example:

```
🛶 *New Enquiry – Alleppey Houseboats*
👤 Name: ...
📞 Phone: ...
🏠 Houseboat: Royal Lagoon (Luxury, 3BR)
🌙 Cruise: Overnight · 2 nights
📅 Check-in: 12 Dec 2026
👨‍👩‍👧 Guests: 4 adults, 2 children
🍛 Meals: Kerala special
🎉 Occasion: Anniversary
📝 Notes: ...
```

Open `https://wa.me/<NUMBER>?text=<encodeURIComponent(message)>` in a new tab.

Every "Enquire" button on the site should scroll to this form and pre-fill the boat or activity it came from.

### 8. Testimonials
A carousel with star ratings.

### 9. FAQ
An accordion covering best season, check-in/out times, what's included, cancellation, and children/pets.

### 10. Footer
Contact details, an embedded Google Map of the Alappuzha boat jetty, social links, and copyright.

### 11. Floating WhatsApp button
In the bottom-right corner on every screen. Opens a general "Hi, I'd like to know more about your houseboats" message.

## Technical

- Plain HTML, CSS and JavaScript (or React + Tailwind if preferred), with no backend.
- Fully responsive. Lazy-load images. Make it accessible: alt text, keyboard-friendly modals.
- Add SEO meta tags for "Alleppey houseboat booking," "Alappuzha backwater tour," and "Kerala houseboat."
- Keep the code clean and commented, so it's easy to swap in real photos, prices and the WhatsApp number.

## Before going live

- Rename the categories (Luxury / Deluxe / Premium / Budget) to match the actual fleet.
- Replace `<NUMBER>` with the WhatsApp number in international format without the `+` (e.g. `919876543210`).
- Replace placeholder photos, prices and boat details with real ones.
