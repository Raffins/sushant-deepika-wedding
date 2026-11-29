# Project Specification: Interactive Hindu & Newari Digital Wedding Invitation

## 1. Project Overview
Build a mobile-first, luxury **interactive single-page web application (SPA)** serving as a digital wedding invitation rooted in **Hindu and Newari (Nepal Mandala) cultural traditions**. The user experience mimics opening a physical embossed royal invitation card with tactile 3D door-opening animations, traditional background music, smooth vertical scroll-snapping sections, and functional guest interactivity (RSVP, Maps, Live Countdown, and Photo Vault).

---

## 2. Visual Identity & Cultural Aesthetic
* **Color Palette:**
  * **Primary Background:** Warm Ivory / Off-White Silk (`#FAF6F0` / `#FFFDF9`) with subtle handmade Nepali *Lokta* paper texture.
  * **Primary Cultural Accent:** Deep Sindoor / Bridal Crimson Red (`#8B0000` & `#B22222`) — symbolizing auspiciousness (*Shubha*), marital bliss (*Saubhagya*), and Newari bridal attire (*Haku Patasi* / red wedding saree).
  * **Secondary Metallic Accent:** Antique Temple Gold (`#C59B27` / `#D4AF37`) for hairline borders, arch frames, and dividers.
  * **Body Typography Color:** Deep Charcoal / Maroon-Black (`#2B1818`) for high readability.
* **Typography (Google Fonts):**
  * **Display / Couple Names:** *Cormorant Garamond* or *Cinzel Decorative* (Paired with Devanagari / Newa script accents like **शुभ विवाह** using *Noto Serif Devanagari*).
  * **Section Headings & Connectors:** *Playfair Display* (Italic for connectors like *&* or *संग / व*).
  * **Labels, Timelines & UI:** *Montserrat* or *Plus Jakarta Sans* (Uppercase with generous letter-spacing `tracking-[0.2em]`).
* **Cultural Motifs & SVG Artwork:**
  * **Central Wax/Emblem Seal:** Intricate **Ashtamangala** (Eight Auspicious Symbols), **Kalash** (sacred vessel with mango leaves & coconut), or **Swayambhu Eyes / Mandala** emblem in gold foil on a crimson medallion.
  * **Corner & Edge Framing:** Embossed red-and-gold **Newari woodcarving (*Aankhijhyal* / floral Paubha lattice)** borders and a traditional **Torana** (ornate temple arch) framing the main viewport.
  * **Auspicious Header:** `|| श्री गणेशाय नमः ||` and `शुभ विवाह` (Shubha Bibaha) subtly placed at the top of the card.

---

## 3. Technical Architecture & Stack
* **Target Environment:** Single-page responsive web app (optimized for `375px–430px` mobile viewports, centered inside a framed container on desktop screens).
* **Recommended Stack:** Pure HTML5, Tailwind CSS (via CDN or Vite), and Vanilla JavaScript (or single-file React/Next.js) so it can be hosted **100% free** as a static site on Cloudflare Pages, Vercel, or GitHub Pages.
* **Scrolling Behavior:** CSS `scroll-snap-type: y mandatory` on the vertical container with `100dvh` full-height sections (`scroll-snap-align: start`), plus subtle `IntersectionObserver` fade-up animations.
* **Audio Integration:** HTML5 `<audio loop>` element featuring soft traditional **Newari Mangal Dhun / Bansuri (flute) & Sitar** wedding instrumental music, triggered upon tapping the opening doors, paired with a floating crimson/gold mute-unmute button in the bottom-right corner.

---

## 4. Section-by-Section Functional Flow

### Screen 0: Interactive Opening Doors (Overlay)
* **Visual:** Full-screen symmetrical ivory-and-crimson embossed doors featuring *Aankhijhyal* lattice patterns and a central gold **Kalash / Mandala** seal button reading *"Tap to Open / निमन्त्रणा खोल्नुहोस्"*.
* **Interaction:** On tap/click:
  1. The central seal fades out.
  2. Left and right doors smoothly slide/swing apart (`transform: translateX(-100%)` and `translateX(100%)`, `1.4s cubic-bezier(0.77, 0, 0.175, 1)`).
  3. Traditional Mangal Dhun audio begins playing.
  4. The overlay unmounts/hides (`pointer-events: none`) to reveal the Hero screen.

### Section 1: Hero & Family Blessings (`शुभ विवाह`)
* **Header:** `|| श्री गणेशाय नमः ||` in gold Devanagari script.
* **Couple Names:** Large serif typography in Crimson Red (e.g., *Aarav & Shreya*), separated by a gold Swastika/Kalash divider.
* **Invitation Verse:** Warm invitation message asking for elders' blessings (*"With the blessings of our parents and ancestors, we cordially invite you to grace the auspicious occasion of our wedding"*).
* **Family Names (Two-Column Layout):**
  * Left: Groom's Family (*e.g., Shrestha Family — Grandson of..., Son of...*)
  * Right: Bride's Family (*e.g., Maharjan Family — Granddaughter of..., Daughter of...*)
* **UI Cue:** Floating bottom pill indicator (`Scroll Down ↓`).

### Section 2: Auspicious Date & Muhurta (`विवाह मिति`)
* **Layout:** Framed inside an ornate Torana arch badge.
* **Details:**
  * **English & Nepali (Bikram Sambat / Nepal Sambat) Dates:** e.g., `24 Mangsir 2083` | `December 10, 2026`.
  * **Day & Lagna/Muhurta Time:** `Thursday` | `10:30 AM (Shubha Lagna)`.

### Section 3: Venue & Navigation (`विवाह स्थल`)
* **Visual:** Custom-styled static map or embedded OpenStreetMap/Leaflet preview inside an octagonal temple-frame border.
* **Details:** Venue Name (e.g., *Gokarna Forest Resort / Heritage Party Palace, Kathmandu*), full address, and a primary Crimson Red button (`Get Directions / स्थान हेर्नुहोस्`) linking directly to Google Maps (`https://maps.google.com/?q=...`).

### Section 4: Live Countdown Timer (`शुभ घडीको प्रतीक्षा`)
* **Widget:** Real-time JavaScript countdown (`Days`, `Hours`, `Minutes`, `Seconds`) styled in crimson-bordered gold cards.
* **Cultural Quote:** Traditional Sanskrit/Newari blessing quote (e.g., *"सप्तपदी — Seven steps together for a lifetime of friendship, strength, and devotion"*).

### Section 5: Wedding Rituals & Timeline (`वैवाहिक कार्यक्रम`)
* Vertical gold timeline line with crimson lotus nodes highlighting key Hindu & Newari ceremonies:
  * **09:30 AM — Janti Agaman & Gwye Daayegu** (Groom's procession arrival & traditional Newari betel-nut welcome ceremony).
  * **11:00 AM — Swayambhu / Kanyadaan & Sindoor Daan** (Sacred Vedic & Newari marriage rituals).
  * **01:30 PM — Newari Samay Baji & Wedding Feast (Bhoye)** (Traditional ceremonial lunch).
  * **06:30 PM — Priti Bhoj (Reception Dinner)** (Evening celebration & blessings).

### Section 6: Traditional Feast Highlights (`भोज विवरण / Menu`)
* Elegant three-part card showcasing the culinary hospitality:
  * **Sagun & Welcome:** *Kheyn Sagun (Egg, Fish, Bara, Wo, Aila/Thwon)* & spiced welcome drinks.
  * **Main Bhoye / Feast:** *Traditional Newari Bhoye & Royal Nepali Thali* (Chatamari, Kachila, Choila, Pulao, Paneer/Mutton delicacies).
  * **Mishtanna (Desserts):** *Juju Dhau (King Curd of Bhaktapur), Lal Mohan & Rasbari*.

### Section 7: Live Guest Photo Vault (`स्मृतिका पलहरू`)
* **Behavior:** Time-locked section with a countdown badge that unlocks automatically on the wedding morning (`Date.now() >= eventStartTimestamp`).
* **Action:** Once unlocked, reveals a button linking directly to a shared **Google Drive / Google Photos Album** where guests can upload candid photos and videos from the ceremony.

### Section 8: Cultural Trivia / Icebreaker (`रमाइलो प्रश्नोत्तर`)
* Lightweight interactive 3-question mini-quiz about the couple & Newari wedding traditions (e.g., *"What does the traditional 'Sagun' symbolize?"* or *"Who said 'I love you' first?"*) where guests enter their name and see their score with a celebratory confetti burst in red and gold.

### Section 9: Interactive RSVP Form (`उपस्थिति जानकारी`)
* **Fields:**
  * Full Name (`नाम, थर`)
  * Attendance Radio Toggle (`सहभागी हुनेछु / Joyfully Accepts` vs. `असमर्थ छु / Regretfully Declines`)
  * Number of Guests Stepper (`- 1 +`)
  * Dietary Note / Blessings Message (`आशीर्वाद सन्देश`)
  * Submit Button (`पठाउनुहोस् / Confirm RSVP`)
* **Backend Integration (Free):** Submit via `fetch()` POST request to a **Google Apps Script Web App** connected to a Google Sheet (with instant confirmation toast UI).

### Section 10: Closing Blessing Card
* Minimal, full-screen crimson-and-ivory closing card with a gold Kalash motif, the couple's monogram, wedding date, and *"तपाईंको गरिमामय उपस्थितिको हार्दिक अपेक्षा गर्दछौं (We eagerly await your gracious presence)"*.

---

## 5. Instructions / Prompt for Antigravity
> **Copy and paste the prompt below directly into Antigravity to generate the complete codebase:**

```text
Act as a Senior Frontend Engineer and UI/UX Designer. Using the attached specification (`newari_wedding_invitation_spec.md`), build a complete, production-ready, mobile-first single-page web application for a Hindu and Newari digital wedding invitation.

Strict Requirements:
1. Aesthetic & Palette: Use an Ivory Silk background (#FAF6F0) with subtle paper grain, Bridal Crimson Red (#8B0000 and #B22222) accents, and Antique Gold (#C59B27) hairline borders. Include authentic Hindu & Newari cultural touches: "|| श्री गणेशाय नमः ||", "शुभ विवाह", custom inline SVG artwork for a Newari Torana arch frame, Aankhijhyal lattice corner motifs, and a central Kalash/Mandala seal.
2. Interactive Opening Doors: Start with a full-screen embossed ivory-and-crimson double-door overlay sealed with a clickable gold Kalash emblem. Tapping it smoothly slides the doors open, starts a soft ambient instrumental audio loop (with a floating mute/unmute toggle), and reveals the invitation.
3. Scroll-Snap Sections: Implement smooth vertical scroll-snapping (`scroll-snap-type: y mandatory`) across all 10 sections: Hero & Family Names, Auspicious Date (Bikram Sambat & Gregorian), Venue & Google Maps Direction button, Live JavaScript Countdown Timer, Hindu-Newari Rituals Timeline (Janti, Gwye Daayegu, Sindoor Daan, Bhoye), Menu Card (featuring Sagun & Juju Dhau), Time-Locked Guest Photo Upload Vault, Interactive Couple & Culture Mini-Quiz, Working RSVP Form (configured for Google Apps Script webhook submission with local state fallback), and Closing Card.
4. Code Structure: Deliver clean, well-commented code with responsive mobile framing (centered 430px phone container on desktop viewports, full width on mobile) and Open Graph meta tags optimized for WhatsApp link previews.
```

---

## 6. Free Deployment Checklist
1. **Audio & Assets:** Place a royalty-free *Bansuri / Mangal Dhun* `.mp3` file (`< 1.5 MB`) and a `300 KB` `og-preview.jpg` image in the root folder.
2. **RSVP Sheet:** Create a Google Sheet → `Extensions > Apps Script` → deploy a `doPost(e)` web app script → paste the generated URL into the RSVP form's `WEBHOOK_URL` constant.
3. **Free Hosting:** Push the folder to GitHub and connect it to **Cloudflare Pages** or **Vercel** (or drag-and-drop onto **Netlify Drop**) for instant, permanent `https://` hosting with zero watermarks.