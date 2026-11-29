# Hindu & Newari Digital Wedding Invitation — Sushant & Deepika

A mobile-first (`430px` centered frame on desktop, full width on mobile) interactive digital wedding invitation SPA built with **HTML5, Tailwind CSS, and Vanilla JavaScript**.

## Key Files
- `index.html` — 3D hinged carved Newari temple doors (`Screen 0`) + Sections 1–10 with Nepali-first typography, rose-petal ambient particles, and WhatsApp Open Graph tags.
- `config.js` — Single configuration file for couple/family details, **Wedding Day (`२ माघ २०८३ / Jan 16, 2027`)** and **Party (`३ माघ २०८३ / Jan 17, 2027`)**, Balambu Chandragiri coordinates, rituals, feast menu, `memoryWall.uploadWebhookUrl`, quiz, and downloadable JPEG card footer.
- `styles.css` — Inspiration-themed section backgrounds (`bg-embossed.jpg`, `bg-jhumka.jpg`, `bg-diya.jpg`), 3D door animation, dark-garnet countdown plaques, and diamond progress navigation.
- `app.js` — Audio engine (`audio.mp3` + Web Audio synthesizer fallback), Leaflet map with `sdlogo.png` beacon pin, two-event `.ics` calendar export, countdown, Google Drive + localStorage Memory Wall with lightbox, trivia quiz, rose-petal canvas, and `1080×1512` JPEG card generator.
- `google-apps-script.gs` — Free Google Drive + Google Sheets Memory Wall backend.

## Setup Checklist
1. **Background Music:** Place your `.mp3` track in the root folder as `audio.mp3` (already fixed and ready).
2. **Save Uploaded Guest Photos to Google Drive (Free):**
   - Open [Google Sheets](https://sheets.new) and rename the tab to `Memories`.
   - Go to **Extensions → Apps Script**, paste the contents of `google-apps-script.gs`, and save.
   - Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) and authorize Drive & Sheets access.
   - Paste the generated `https://script.google.com/macros/s/.../exec` URL into `config.js` → `memoryWall.uploadWebhookUrl`.
   - Uploaded guest photos are saved automatically into your Google Drive folder **`Sushant-Deepika-Wedding-Memories`** and displayed live to all visitors!
3. **Preview Locally:** Run `python -m http.server 8000` inside this folder and open **`http://localhost:8000`**.
