/**
 * ============================================================================
 * HINDU & NEWARI DIGITAL WEDDING INVITATION — APPLICATION LOGIC (NEPALI FIRST)
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);

  function toNepaliDigits(num) {
    const digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    return String(num).replace(/\d/g, (d) => digits[Number(d)]);
  }

  // --------------------------------------------------------------------------
  // 1. HYDRATE CONTENT FROM config.js
  // --------------------------------------------------------------------------
  function hydrateContent() {
    // Door threshold couple names
    const doorNames = $("door-couple-names");
    if (doorNames) {
      doorNames.textContent = `${cfg.couple.groomFirstName} र ${cfg.couple.brideFirstName}`;
    }

    // Hero & Families
    $("hero-auspicious").textContent = cfg.couple.auspiciousHeader;
    $("hero-ceremony-title").textContent = cfg.couple.ceremonyTitleDevanagari;
    $("hero-groom-name").textContent = cfg.couple.groomFirstName;
    $("hero-bride-name").textContent = cfg.couple.brideFirstName;
    $("hero-couple-en").textContent = `${cfg.couple.groomFirstNameEn} & ${cfg.couple.brideFirstNameEn}`;
    $("hero-verse").textContent = cfg.couple.invitationVerse;
    $("hero-portrait-img").src = cfg.couple.portraitImage;

    $("groom-family-heading").textContent = cfg.families.groom.heading;
    $("groom-family-name").textContent = cfg.families.groom.familyName;
    $("groom-grandparents").textContent = cfg.families.groom.grandparents;
    $("groom-parents").textContent = `${cfg.families.groom.parents} (${cfg.families.groom.residence})`;

    $("bride-family-heading").textContent = cfg.families.bride.heading;
    $("bride-family-name").textContent = cfg.families.bride.familyName;
    $("bride-grandparents").textContent = cfg.families.bride.grandparents;
    $("bride-parents").textContent = `${cfg.families.bride.parents} (${cfg.families.bride.residence})`;

    // Two Separate Days: Wedding Day & Wedding Feast
    const w = cfg.dates.weddingDay;
    $("wday-badge").textContent = `${w.badge} — ${w.title}`;
    $("wday-bs-np").textContent = w.bikramSambat;
    $("wday-bs-en").textContent = w.bikramSambatEn;
    $("wday-greg").textContent = w.gregorianDate;
    $("wday-day").textContent = w.dayOfWeek;
    $("wday-time-label").textContent = w.timeLabel;
    $("wday-time").textContent = w.time;

    const f = cfg.dates.feastDay;
    $("fday-badge").textContent = `${f.badge} — ${f.title}`;
    $("fday-bs-np").textContent = f.bikramSambat;
    $("fday-bs-en").textContent = f.bikramSambatEn;
    $("fday-greg").textContent = f.gregorianDate;
    $("fday-day").textContent = f.dayOfWeek;
    $("fday-time-label").textContent = f.timeLabel;
    $("fday-time").textContent = f.time;

    // First Map: Marriage Location (2 Magh — Home, Balambu)
    $("venue-day-badge").textContent = cfg.venue.badge;
    $("venue-name").textContent = cfg.venue.name;
    $("venue-sub").textContent = cfg.venue.subVenue;
    $("venue-address").textContent = cfg.venue.address;
    $("venue-landmarks").textContent = cfg.venue.landmarks;
    $("venue-maps-link").href = cfg.venue.googleMapsUrl;

    // Second Map: Feast / Party Location (3 Magh — Party Palace)
    if (cfg.feastVenue) {
      $("feast-venue-day-badge").textContent = cfg.feastVenue.badge;
      $("feast-venue-name").textContent = cfg.feastVenue.name;
      $("feast-venue-sub").textContent = cfg.feastVenue.subVenue;
      $("feast-venue-address").textContent = cfg.feastVenue.address;
      $("feast-venue-landmarks").textContent = cfg.feastVenue.landmarks;
      $("feast-venue-maps-link").href = cfg.feastVenue.googleMapsUrl;
    }

    // Countdown Quote
    $("quote-sanskrit").textContent = cfg.countdown.sanskritQuote;
    $("quote-translation").textContent = `"${cfg.countdown.translation}"`;

    // Two-Day Rituals & Feast Schedule
    const timelineEl = $("rituals-timeline");
    const lineHTML = `<div class="absolute bottom-3 left-[11px] top-3 w-[1.5px] bg-gradient-to-b from-gold/30 via-gold to-gold/30"></div>`;
    timelineEl.innerHTML =
      lineHTML +
      cfg.rituals
        .map((item, idx) => {
          const isDayTwo = idx === cfg.rituals.length - 1;
          const badgeClass = isDayTwo
            ? "border border-gold bg-gold/15 text-crimson"
            : "bg-crimson text-ivoryLight";
          return `
        <div class="relative overflow-hidden rounded-xl border border-gold/50 bg-ivoryLight/95 p-2.5 pl-3 shadow-sm">
          <span class="absolute bottom-0 left-0 top-0 w-1 ${isDayTwo ? "bg-gold" : "bg-crimson"}"></span>
          <span class="absolute -left-[22px] top-3.5 flex h-4 w-4 items-center justify-center rounded-full border border-goldBright ${isDayTwo ? "bg-gold" : "bg-crimson"} shadow">
            <span class="h-1.5 w-1.5 rounded-full bg-ivoryLight"></span>
          </span>
          <div class="flex flex-wrap items-center justify-between gap-1">
            <span class="font-devanagari rounded-full px-2.5 py-0.5 text-[9.5px] font-semibold ${badgeClass}">${item.dayTag}</span>
            <span class="font-devanagari text-[10.5px] font-bold text-crimson">${item.time}</span>
          </div>
          <div class="mt-1 flex items-baseline justify-between gap-2">
            <h3 class="font-newari-title text-[15px] leading-tight text-charcoal">${item.title}</h3>
            <span class="shrink-0 text-[8.5px] font-semibold uppercase tracking-wider text-gold">${item.subtitle}</span>
          </div>
          <p class="font-devanagari mt-0.5 text-[10.5px] leading-snug text-charcoal/80">${item.description}</p>
        </div>`;
        })
        .join("");

    // Memory Wall copy
    $("memory-heading").textContent = `${cfg.memoryWall.heading} • फोटो थप्नुहोस्`;
    $("memory-subtitle").textContent = cfg.memoryWall.subtitle;

    // Closing Card (Symmetric Two-Column Date Pills + Ornate Monogram)
    $("closing-blessing-img").src = cfg.couple.blessingImage;
    $("closing-names").textContent = `${cfg.couple.groomFirstName} र ${cfg.couple.brideFirstName}`;
    const gInitial = escapeHTML(cfg.couple.groomFirstNameEn.charAt(0));
    const bInitial = escapeHTML(cfg.couple.brideFirstNameEn.charAt(0));
    $("closing-monogram").innerHTML = `${gInitial} <span class="font-serif-italic text-base font-normal">&amp;</span> ${bInitial}`;
    $("closing-wday-np").textContent = w.bikramSambat;
    $("closing-wday-en").textContent = `${w.gregorianDate} • ${w.timeEn}`;
    $("closing-fday-np").textContent = f.bikramSambat;
    $("closing-fday-en").textContent = `${f.gregorianDate} • 1:00 PM`;
  }

  // --------------------------------------------------------------------------
  // 2. AUDIO ENGINE (MP3 + Gentle Web Audio API Bansuri/Tanpura Synthesizer)
  // --------------------------------------------------------------------------
  const AudioEngine = {
    isPlaying: false,
    wasPlayingBeforeHide: false,
    mode: "none",
    ctx: null,
    synthTimer: null,
    masterGain: null,
    mp3El: $("bg-audio"),

    async start() {
      if (this.isPlaying) return;
      const mp3Available = await this.tryMp3();
      if (mp3Available) {
        this.mode = "mp3";
        this.isPlaying = true;
      } else {
        this.startSynth();
        this.mode = "synth";
        this.isPlaying = true;
      }
      this.updateUI();
    },

    tryMp3() {
      return new Promise((resolve) => {
        if (!cfg.audio || !cfg.audio.src) {
          resolve(false);
          return;
        }
        // Only assign src once so pause/unmute resumes seamlessly without restarting
        if (!this.mp3El.getAttribute("src")) {
          this.mp3El.setAttribute("src", cfg.audio.src);
          this.mp3El.load();
        }
        this.mp3El.volume = 0.65;
        const playPromise = this.mp3El.play();
        if (playPromise !== undefined) {
          playPromise.then(() => resolve(true)).catch(() => resolve(false));
        } else {
          resolve(false);
        }
      });
    },

    startSynth() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 1.4);
      this.masterGain.connect(this.ctx.destination);

      const droneFreqs = [146.83, 220.0, 293.66];
      this.droneOscs = droneFreqs.map((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.value = freq;
        gain.gain.value = idx === 0 ? 0.16 : 0.08;
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start();
        return osc;
      });

      const melody = [
        { f: 587.33, d: 0.9 },
        { f: 659.25, d: 0.7 },
        { f: 739.99, d: 1.1 },
        { f: 880.0, d: 1.2 },
        { f: 739.99, d: 0.8 },
        { f: 659.25, d: 1.0 },
        { f: 587.33, d: 1.6 },
        { f: 0, d: 0.9 },
      ];
      let step = 0;

      const playNote = () => {
        if (!this.isPlaying || this.mode !== "synth" || !this.ctx) return;
        const note = melody[step % melody.length];
        step += 1;

        if (note.f > 0) {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(note.f, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.24, now + 0.18);
          gain.gain.exponentialRampToValueAtTime(0.001, now + note.d);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + note.d + 0.05);
        }

        this.synthTimer = setTimeout(playNote, note.d * 1000);
      };

      playNote();
    },

    stop() {
      this.isPlaying = false;
      if (this.mode === "mp3") {
        this.mp3El.pause();
      }
      if (this.synthTimer) {
        clearTimeout(this.synthTimer);
        this.synthTimer = null;
      }
      if (this.droneOscs) {
        this.droneOscs.forEach((osc) => {
          try { osc.stop(); } catch (_) {}
        });
        this.droneOscs = null;
      }
      if (this.masterGain && this.ctx) {
        try { this.masterGain.disconnect(); } catch (_) {}
        this.masterGain = null;
      }
      this.updateUI();
    },

    toggle() {
      this.wasPlayingBeforeHide = false;
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
    },

    pauseForBackground() {
      if (!this.isPlaying) return;
      this.wasPlayingBeforeHide = true;
      this.stop();
    },

    resumeFromBackground() {
      if (!this.wasPlayingBeforeHide || this.isPlaying) return;
      this.wasPlayingBeforeHide = false;
      this.start();
    },

    updateUI() {
      const btn = $("audio-toggle-btn");
      const label = $("audio-label");
      if (this.isPlaying) {
        btn.classList.add("is-playing");
        label.textContent = "संगीत";
      } else {
        btn.classList.remove("is-playing");
        label.textContent = "बन्द";
      }
    },
  };

  // --------------------------------------------------------------------------
  // 3. 3D HINGED OPENING DOORS & BLUR-TO-FOCUS REVEAL
  // --------------------------------------------------------------------------
  function fitDoorStage() {
    const overlay = $("doors-overlay");
    const stage = $("door-stage");
    if (!overlay || !stage) return;

    const cw = overlay.clientWidth || 430;
    const ch = overlay.clientHeight || 880;
    const targetRatio = 768 / 1376;

    let sw, sh;
    if (cw / ch > targetRatio) {
      sw = cw;
      sh = cw / targetRatio;
    } else {
      sh = ch;
      sw = ch * targetRatio;
    }
    stage.style.width = `${Math.ceil(sw)}px`;
    stage.style.height = `${Math.ceil(sh)}px`;
  }

  function initDoors() {
    const overlay = $("doors-overlay");
    const snapContainer = $("snap-container");
    const openBtn = $("open-doors-btn");
    const replayBtn = $("replay-doors-btn");
    const audioBtn = $("audio-toggle-btn");
    const dotsNav = $("progress-dots");

    fitDoorStage();
    window.addEventListener("resize", fitDoorStage);

    openBtn.addEventListener("click", () => {
      overlay.classList.add("is-open");
      // Smoothly bring the blurred Hero card underneath into sharp focus
      snapContainer.classList.remove("is-blurred");
      audioBtn.classList.remove("hidden");
      dotsNav.classList.remove("hidden");
      AudioEngine.start();
    });

    replayBtn.addEventListener("click", () => {
      window.scrollToSection(0);
      setTimeout(() => {
        fitDoorStage();
        snapContainer.classList.add("is-blurred");
        overlay.classList.remove("is-open");
      }, 300);
    });

    audioBtn.addEventListener("click", () => AudioEngine.toggle());

    // Automatically pause music when browser is minimized, tab switched, or closed
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        AudioEngine.pauseForBackground();
      } else {
        AudioEngine.resumeFromBackground();
      }
    });

    window.addEventListener("pagehide", () => AudioEngine.stop());
    window.addEventListener("beforeunload", () => AudioEngine.stop());
    window.addEventListener("blur", () => {
      // On Windows/macOS taskbar minimize or app switch, pause cleanly if hidden
      if (document.hidden) {
        AudioEngine.pauseForBackground();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. SCROLL-SNAP NAVIGATION & INTERSECTION OBSERVER ANIMATIONS
  // --------------------------------------------------------------------------
  function initScrollAndObservers() {
    const container = $("snap-container");
    const sections = Array.from(document.querySelectorAll(".snap-section"));
    const dotsNav = $("progress-dots");

    dotsNav.innerHTML = sections
      .map(
        (_, i) =>
          `<button type="button" class="progress-dot ${i === 0 ? "active" : ""}" aria-label="खण्ड ${i + 1}" data-target="${i}"></button>`
      )
      .join("");

    const dots = Array.from(dotsNav.querySelectorAll(".progress-dot"));

    window.scrollToSection = (index) => {
      if (sections[index]) {
        sections[index].scrollIntoView({ behavior: "smooth" });
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        window.scrollToSection(Number(dot.dataset.target));
      });
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.section);
            dots.forEach((d, i) => d.classList.toggle("active", i === idx));
            entry.target.querySelectorAll(".reveal-up").forEach((el) => {
              el.classList.add("is-visible");
            });
            if (idx === 2 || idx === 5) {
              mountedMaps.forEach((m) => setTimeout(() => m.invalidateSize(), 120));
            }
          }
        });
      },
      { root: container, threshold: 0.45 }
    );

    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  // --------------------------------------------------------------------------
  // 5. VENUE MAPS (MARRIAGE HOME & FEAST PARTY PALACE + OFFLINE SVG FALLBACK)
  // --------------------------------------------------------------------------
  const mountedMaps = [];

  function mountVenueMap(mapId, fallbackId, venueObj) {
    const mapEl = $(mapId);
    const fallbackEl = $(fallbackId);
    if (!mapEl || !venueObj || !venueObj.coordinates) return;
    const { lat, lng } = venueObj.coordinates;

    if (typeof window.L === "undefined") {
      if (fallbackEl) fallbackEl.classList.remove("hidden");
      return;
    }

    try {
      const map = window.L.map(mapEl, {
        center: [lat, lng],
        zoom: 15,
        zoomControl: false,
        attributionControl: false,
      });

      const tiles = window.L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        { maxZoom: 18 }
      );

      let tileErrorCount = 0;
      tiles.on("tileerror", () => {
        tileErrorCount += 1;
        if (tileErrorCount >= 2 && fallbackEl) {
          fallbackEl.classList.remove("hidden");
        }
      });

      tiles.addTo(map);

      const goldGradId = `pinGold-${mapId}`;
      const crimsonGradId = `pinCrimson-${mapId}`;

      const sdLogoPin = window.L.divIcon({
        className: "",
        html: `
          <div style="position:relative;width:52px;height:64px;filter:drop-shadow(0 6px 12px rgba(43,10,10,0.52));">
            <span class="map-pin-beacon"></span>
            <svg viewBox="0 0 52 62" width="52" height="62" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="${goldGradId}" x1="6" y1="4" x2="46" y2="52" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#FFF0B5" />
                  <stop offset="50%" stop-color="#D4AF37" />
                  <stop offset="100%" stop-color="#8A6312" />
                </linearGradient>
                <linearGradient id="${crimsonGradId}" x1="12" y1="4" x2="40" y2="56" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#A61717" />
                  <stop offset="55%" stop-color="#8B0000" />
                  <stop offset="100%" stop-color="#520000" />
                </linearGradient>
              </defs>
              <path d="M26 2 C13 2 3 12 3 24.5 C3 38.5 26 59 26 59 C26 59 49 38.5 49 24.5 C49 12 39 2 26 2 Z" fill="url(#${crimsonGradId})" stroke="url(#${goldGradId})" stroke-width="2.4" />
              <circle cx="26" cy="24" r="18" fill="#FFFDF8" stroke="url(#${goldGradId})" stroke-width="1.6" />
              <circle cx="26" cy="24" r="16.2" fill="none" stroke="rgba(139,0,0,0.18)" stroke-width="0.7" />
            </svg>
            <img
              src="assets/sdlogo.png"
              alt="S &amp; D Venue Pin"
              style="position:absolute;left:10px;top:8px;width:32px;height:32px;object-fit:contain;pointer-events:none;"
            />
          </div>`,
        iconSize: [52, 64],
        iconAnchor: [26, 60],
      });

      window.L.marker([lat, lng], { icon: sdLogoPin })
        .addTo(map)
        .bindPopup(`<strong>${escapeHTML(venueObj.name)}</strong><br>${escapeHTML(venueObj.address)}`);

      mountedMaps.push(map);
    } catch (_) {
      if (fallbackEl) fallbackEl.classList.remove("hidden");
    }
  }

  function initVenueMap() {
    mountVenueMap("venue-map", "venue-map-fallback", cfg.venue);
    if (cfg.feastVenue) {
      mountVenueMap("feast-venue-map", "feast-venue-map-fallback", cfg.feastVenue);
    }
  }

  // --------------------------------------------------------------------------
  // 6. SAVE BOTH DATES (.ICS CALENDAR DOWNLOAD)
  // --------------------------------------------------------------------------
  function initCalendarDownload() {
    $("add-calendar-btn").addEventListener("click", () => {
      const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const stamp = fmt(new Date().toISOString());
      const w = cfg.dates.weddingDay;
      const f = cfg.dates.feastDay;
      const feastUrl = (cfg.feastVenue && cfg.feastVenue.googleMapsUrl) || cfg.venue.googleMapsUrl;

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Hindu Newari Wedding Invitation//NE",
        "BEGIN:VEVENT",
        `UID:${Date.now()}-wedding@newari-invite`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${fmt(w.isoStart)}`,
        `DTEND:${fmt(w.isoEnd)}`,
        `SUMMARY:शुभ विवाह — ${cfg.couple.groomFirstNameEn} & ${cfg.couple.brideFirstNameEn}`,
        `LOCATION:${w.venueName}`,
        `DESCRIPTION:${cfg.couple.invitationVerse} Directions: ${cfg.venue.googleMapsUrl}`,
        "END:VEVENT",
        "BEGIN:VEVENT",
        `UID:${Date.now()}-feast@newari-invite`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${fmt(f.isoStart)}`,
        `DTEND:${fmt(f.isoEnd)}`,
        `SUMMARY:विवाह भोज (Party) — ${cfg.couple.groomFirstNameEn} & ${cfg.couple.brideFirstNameEn}`,
        `LOCATION:${f.venueName}`,
        `DESCRIPTION:भव्य नेवारी भोज र प्रीति भोज। Directions: ${feastUrl}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${cfg.couple.groomFirstNameEn}-${cfg.couple.brideFirstNameEn}-Wedding-and-Feast.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // --------------------------------------------------------------------------
  // 7. LIVE COUNTDOWN (NEPALI NUMERALS + FEAST COUNTER)
  // --------------------------------------------------------------------------
  function updateTimers() {
    const now = Date.now();
    const weddingTarget = new Date(cfg.dates.weddingDay.isoStart).getTime();
    const feastTarget = new Date(cfg.dates.feastDay.isoStart).getTime();
    const diff = weddingTarget - now;

    if (diff <= 0) {
      $("cd-days").textContent = "००";
      $("cd-hours").textContent = "००";
      $("cd-mins").textContent = "००";
      $("cd-secs").textContent = "००";
      $("countdown-status").textContent = "शुभ विवाह सम्पन्न • आज पावन विवाह दिन!";
    } else {
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      $("cd-days").textContent = toNepaliDigits(String(d).padStart(2, "0"));
      $("cd-hours").textContent = toNepaliDigits(String(h).padStart(2, "0"));
      $("cd-mins").textContent = toNepaliDigits(String(m).padStart(2, "0"));
      $("cd-secs").textContent = toNepaliDigits(String(s).padStart(2, "0"));
      $("countdown-status").textContent = `विवाह दिन (${cfg.dates.weddingDay.bikramSambat}) सम्म बाँकी समय`;
    }

    const feastDiff = feastTarget - now;
    if (feastDiff > 0) {
      const fd = Math.ceil(feastDiff / (1000 * 60 * 60 * 24));
      $("feast-countdown-pill").textContent = `विवाह भोज (${cfg.dates.feastDay.bikramSambat}) हुन ${toNepaliDigits(fd)} दिन बाँकी`;
    } else {
      $("feast-countdown-pill").textContent = "भव्य नेवारी भोजको शुभकामना!";
    }
  }

  // --------------------------------------------------------------------------
  // 8. CONFETTI BURST (CRIMSON & GOLD)
  // --------------------------------------------------------------------------
  function launchConfetti() {
    const canvas = $("confetti-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const colors = ["#8B0000", "#B22222", "#C59B27", "#D4AF37", "#FFE699"];
    const particles = Array.from({ length: 65 }, () => ({
      x: canvas.width / 2,
      y: canvas.height * 0.45,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 0.85) * 10,
      size: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      life: 1,
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.rot += p.vRot;
        p.life -= 0.013;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });

      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // 9. UNFORGETTABLE MEMORY UPLOAD WALL (LIVE UPLOAD NOW)
  // --------------------------------------------------------------------------
  const MEMORY_STORAGE_KEY = "newari_wedding_memories_v1";

  function compressImageFile(file, maxWidth = 640, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(c.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function loadMemories() {
    try {
      return JSON.parse(localStorage.getItem(MEMORY_STORAGE_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  function saveMemories(list) {
    try {
      localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initMemoryWall() {
    const form = $("memory-form");
    const fileInput = $("memory-photo-input");
    const thumb = $("memory-preview-thumb");
    const fileLabel = $("memory-file-label");
    const gallery = $("memory-gallery");
    const countEl = $("memory-count");
    const submitBtn = $("memory-submit-btn");

    let pendingImageDataUrl = "";
    let cloudMemories = [];
    const hasCloudSync = Boolean(cfg.memoryWall.uploadWebhookUrl && cfg.memoryWall.uploadWebhookUrl.startsWith("http"));

    function getMergedMemories() {
      const localList = loadMemories();
      if (!cloudMemories.length) return localList;
      const seen = new Set(cloudMemories.map((m) => String(m.id)));
      return [...cloudMemories, ...localList.filter((m) => !seen.has(String(m.id)))];
    }

    async function fetchCloudMemories() {
      if (!hasCloudSync) return;
      try {
        const res = await fetch(cfg.memoryWall.uploadWebhookUrl);
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.memories)) {
          cloudMemories = data.memories.map((m) => ({ ...m, isCloud: true }));
          renderGallery();
        }
      } catch (_) {}
    }

    function renderGallery() {
      const memories = getMergedMemories();
      countEl.textContent = `${toNepaliDigits(memories.length)} सम्झना`;

      if (memories.length === 0) {
        gallery.innerHTML = `
          <div class="font-devanagari col-span-2 rounded-xl border border-dashed border-gold/45 bg-ivoryLight/80 py-4 text-center text-[11px] text-charcoal/70">
            ${cfg.couple.groomFirstName} र ${cfg.couple.brideFirstName} का लागि पहिलो सम्झना फोटो वा शुभकामना सन्देश यहाँ राख्नुहोस्!
          </div>`;
        return;
      }

      gallery.innerHTML = memories
        .map((m) => {
          const delBtn = m.isCloud
            ? ""
            : `<button
                type="button"
                data-del-id="${m.id}"
                title="हटाउनुहोस्"
                class="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/65 text-[10px] text-white opacity-85 hover:bg-crimson"
              >×</button>`;

          if (m.image) {
            return `
            <div class="polaroid-card group relative overflow-hidden rounded-xl border border-gold/65 bg-ivoryLight p-1.5 shadow-md">
              <div data-open-id="${m.id}" class="relative h-24 w-full cursor-pointer overflow-hidden rounded-lg bg-ivory">
                <img src="${m.image}" alt="${escapeHTML(m.caption || m.author)}" class="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                <span class="font-devanagari absolute left-1 top-1 rounded-full bg-crimson/90 px-2 py-0.5 text-[8.5px] font-bold text-ivoryLight">${escapeHTML(m.memoryWith)}</span>
                ${delBtn}
              </div>
              ${m.caption ? `<p class="font-devanagari mt-1 truncate text-[10px] font-bold text-charcoal">${escapeHTML(m.caption)}</p>` : ""}
              <p class="font-devanagari truncate text-[9px] font-medium text-gold">${escapeHTML(m.author)}</p>
            </div>`;
          }

          // Message / Blessing Note Card (when uploaded without photo)
          return `
          <div data-open-id="${m.id}" class="polaroid-card relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-gold/75 bg-gradient-to-b from-ivoryLight to-ivory p-2.5 shadow-md">
            <div>
              <div class="flex items-center justify-between gap-1">
                <span class="font-devanagari rounded-full bg-crimson/90 px-2 py-0.5 text-[8.5px] font-bold text-ivoryLight">${escapeHTML(m.memoryWith)}</span>
                <span class="font-display text-lg leading-none text-gold">“</span>
              </div>
              <p class="font-devanagari mt-1.5 line-clamp-3 text-[10.5px] leading-snug text-charcoal">${escapeHTML(m.caption)}</p>
            </div>
            <p class="font-devanagari mt-1.5 truncate border-t border-gold/25 pt-1 text-[9px] font-semibold text-crimson">— ${escapeHTML(m.author)}</p>
            ${delBtn}
          </div>`;
        })
        .join("");

      gallery.querySelectorAll("[data-open-id]").forEach((card) => {
        card.addEventListener("click", (ev) => {
          if (ev.target.closest("[data-del-id]")) return;
          const item = getMergedMemories().find((m) => String(m.id) === String(card.dataset.openId));
          if (!item) return;
          const lbImg = $("lightbox-img");
          if (item.image) {
            lbImg.src = item.image;
            lbImg.classList.remove("hidden");
          } else {
            lbImg.src = "";
            lbImg.classList.add("hidden");
          }
          $("lightbox-tag").textContent = item.memoryWith;
          $("lightbox-caption").textContent = item.caption || "";
          $("lightbox-author").textContent = `— ${item.author}`;
          $("memory-lightbox").classList.remove("hidden");
        });
      });

      gallery.querySelectorAll("[data-del-id]").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const id = btn.dataset.delId;
          const next = loadMemories().filter((item) => String(item.id) !== String(id));
          saveMemories(next);
          renderGallery();
        });
      });
    }

    const lightboxClose = $("lightbox-close");
    if (lightboxClose) {
      lightboxClose.addEventListener("click", () => $("memory-lightbox").classList.add("hidden"));
      $("memory-lightbox").addEventListener("click", (ev) => {
        if (ev.target.id === "memory-lightbox") $("memory-lightbox").classList.add("hidden");
      });
    }

    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      fileLabel.textContent = "तस्बिर तयार हुँदैछ...";
      try {
        pendingImageDataUrl = await compressImageFile(file);
        thumb.src = pendingImageDataUrl;
        thumb.classList.remove("hidden");
        fileLabel.textContent = file.name.slice(0, 22);
      } catch (_) {
        fileLabel.textContent = "फोटो लोड भएन — अर्को छान्नुहोस्";
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const authorInput = $("memory-author");
      const errorEl = $("memory-error");
      const author = authorInput.value.trim();
      const caption = $("memory-caption").value.trim();
      const memoryWith = document.querySelector('input[name="memoryWith"]:checked')?.value || "दुवैजनासँग";

      if (errorEl) errorEl.classList.add("hidden");
      authorInput.classList.remove("border-crimson", "ring-1", "ring-crimson");

      if (!author) {
        if (errorEl) {
          errorEl.textContent = "कृपया पहिले तपाईंको शुभ नाम लेख्नुहोस्! (Name is mandatory)";
          errorEl.classList.remove("hidden");
        }
        authorInput.classList.add("border-crimson", "ring-1", "ring-crimson");
        authorInput.focus();
        return;
      }

      if (!pendingImageDataUrl && !caption) {
        if (errorEl) {
          errorEl.textContent = "कृपया फोटो वा शुभकामना सन्देश लेख्नुहोस्!";
          errorEl.classList.remove("hidden");
        }
        $("memory-caption").focus();
        return;
      }

      const entry = {
        id: Date.now(),
        author,
        caption,
        memoryWith,
        image: pendingImageDataUrl || "",
        createdAt: new Date().toISOString(),
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "पठाउँदैछ...";

      let uploadedToDrive = false;
      if (hasCloudSync) {
        try {
          const res = await fetch(cfg.memoryWall.uploadWebhookUrl, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(entry),
          });
          if (res.ok) {
            const result = await res.json();
            if (result && result.ok) {
              if (result.imageUrl) entry.image = result.imageUrl;
              entry.isCloud = true;
              cloudMemories.unshift(entry);
              uploadedToDrive = true;
            }
          }
        } catch (_) {
          uploadedToDrive = false;
        }
      }

      if (!uploadedToDrive) {
        const list = loadMemories();
        list.unshift(entry);
        saveMemories(list.slice(0, 18));
      }

      pendingImageDataUrl = "";
      form.reset();
      thumb.classList.add("hidden");
      thumb.src = "";
      fileLabel.textContent = uploadedToDrive
        ? "सुरक्षित रूपमा साझा भयो ✓"
        : "फोटो राख्नुहोस् (ऐच्छिक • Optional Photo)";
      submitBtn.disabled = false;
      submitBtn.textContent = "सम्झना / सन्देश पठाउनुहोस् • Share";

      renderGallery();
      launchConfetti();
    });

    renderGallery();
    fetchCloudMemories();
  }

  // --------------------------------------------------------------------------
  // 10. CULTURAL TRIVIA MINI-QUIZ (NEPALI)
  // --------------------------------------------------------------------------
  function initQuiz() {
    const startView = $("quiz-start-view");
    const questionView = $("quiz-question-view");
    const resultView = $("quiz-result-view");

    const nameInput = $("quiz-guest-name");
    const startBtn = $("quiz-start-btn");
    const nextBtn = $("quiz-next-btn");
    const replayBtn = $("quiz-replay-btn");

    let guestName = "आदरणीय अतिथि";
    let qIndex = 0;
    let score = 0;

    function renderQuestion() {
      const q = cfg.quiz[qIndex];
      $("quiz-progress").textContent = `प्रश्न ${toNepaliDigits(qIndex + 1)} / ${toNepaliDigits(cfg.quiz.length)}`;
      $("quiz-live-score").textContent = `अङ्क: ${toNepaliDigits(score)}`;
      $("quiz-q-text").textContent = q.question;
      $("quiz-fact").classList.add("hidden");
      nextBtn.classList.add("hidden");

      const optionsEl = $("quiz-options");
      const letters = ["क", "ख", "ग", "घ"];
      optionsEl.innerHTML = q.options
        .map(
          (opt, idx) => `
          <button
            type="button"
            data-idx="${idx}"
            class="quiz-opt-btn font-devanagari flex w-full items-center gap-2.5 rounded-xl border border-gold/50 bg-ivory px-3 py-2 text-left text-xs font-medium text-charcoal transition hover:border-crimson hover:bg-crimson/5"
          ><span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-ivoryLight text-[10px] font-bold text-crimson">${letters[idx] || idx + 1}</span><span>${opt}</span></button>`
        )
        .join("");

      optionsEl.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.idx);
          const allBtns = optionsEl.querySelectorAll(".quiz-opt-btn");
          allBtns.forEach((b) => (b.disabled = true));

          if (chosen === q.correctIndex) {
            score += 1;
            btn.classList.add("border-emerald-700", "bg-emerald-50", "text-emerald-900", "font-semibold");
          } else {
            btn.classList.add("border-crimson", "bg-crimson/10", "text-crimson");
            allBtns[q.correctIndex].classList.add("border-emerald-700", "bg-emerald-50", "text-emerald-900", "font-semibold");
          }

          $("quiz-live-score").textContent = `अङ्क: ${toNepaliDigits(score)}`;
          $("quiz-fact").textContent = q.fact;
          $("quiz-fact").classList.remove("hidden");
          nextBtn.textContent = qIndex < cfg.quiz.length - 1 ? "अर्को प्रश्न →" : "नतिजा हेर्नुहोस् ✨";
          nextBtn.classList.remove("hidden");
        });
      });
    }

    startBtn.addEventListener("click", () => {
      guestName = nameInput.value.trim() || "आदरणीय अतिथि";
      qIndex = 0;
      score = 0;
      startView.classList.add("hidden");
      resultView.classList.add("hidden");
      questionView.classList.remove("hidden");
      renderQuestion();
    });

    nextBtn.addEventListener("click", () => {
      qIndex += 1;
      if (qIndex < cfg.quiz.length) {
        renderQuestion();
      } else {
        questionView.classList.add("hidden");
        resultView.classList.remove("hidden");
        $("quiz-result-score").textContent = `${toNepaliDigits(score)} / ${toNepaliDigits(cfg.quiz.length)}`;
        $("quiz-result-msg").textContent =
          score === cfg.quiz.length
            ? `बधाई छ ${guestName}! तपाईं नेवारी संस्कृति तथा ${cfg.couple.groomFirstName} र ${cfg.couple.brideFirstName} को उत्सबबारे साँच्चै जानकार हुनुहुँदो रहेछ!`
            : `धन्यवाद ${guestName}! विवाह समारोह र भव्य नेवारी भोजमा भेटेर रमाइलो गरौँला!`;
        launchConfetti();
      }
    });

    replayBtn.addEventListener("click", () => {
      resultView.classList.add("hidden");
      startView.classList.remove("hidden");
    });
  }

  // --------------------------------------------------------------------------
  // 11. PERSONALIZED JPEG INVITATION GENERATOR & DOWNLOADER (NEPALI + NEWARI)
  // --------------------------------------------------------------------------
  function initPersonalizedDownload() {
    const canvas = $("invite-card-canvas");
    const ctx = canvas.getContext("2d");
    const input = $("recipient-name-input");
    const downloadBtn = $("download-jpeg-btn");
    const statusEl = $("download-status");

    const portraitImg = new Image();
    let portraitLoaded = false;
    portraitImg.onload = () => {
      portraitLoaded = true;
      drawCard(input.value);
    };
    portraitImg.src = cfg.couple.portraitImage;

    const bgEmbossedImg = new Image();
    let bgLoaded = false;
    bgEmbossedImg.onload = () => {
      bgLoaded = true;
      drawCard(input.value);
    };
    bgEmbossedImg.src = "assets/bg-embossed.jpg";

    function drawCornerFlourish(x, y, sx, sy) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sx, sy);
      ctx.strokeStyle = "#C59B27";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(0, 78);
      ctx.lineTo(0, 14);
      ctx.quadraticCurveTo(0, 0, 14, 0);
      ctx.lineTo(78, 0);
      ctx.stroke();

      ctx.strokeStyle = "rgba(139, 0, 0, 0.48)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(16, 58);
      ctx.lineTo(16, 20);
      ctx.quadraticCurveTo(16, 16, 20, 16);
      ctx.lineTo(58, 16);
      ctx.stroke();

      ctx.fillStyle = "#C59B27";
      ctx.beginPath();
      ctx.arc(16, 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawHairlineDivider(centerX, y, halfWidth) {
      const grad = ctx.createLinearGradient(centerX - halfWidth, y, centerX + halfWidth, y);
      grad.addColorStop(0, "rgba(197, 155, 39, 0)");
      grad.addColorStop(0.5, "rgba(197, 155, 39, 0.95)");
      grad.addColorStop(1, "rgba(197, 155, 39, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX - halfWidth, y);
      ctx.lineTo(centerX + halfWidth, y);
      ctx.stroke();
    }

    function drawCard(rawRecipient) {
      const W = canvas.width;  // 1080
      const H = canvas.height; // 1512
      const recipient = (rawRecipient || "").trim() || "आदरणीय अतिथि तथा परिवारजन";

      // 1. Warm Silk Base + Embossed Floral Relief Background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, "#FFFDF9");
      bgGrad.addColorStop(0.5, "#FAF6F0");
      bgGrad.addColorStop(1, "#F3E9D8");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      if (bgLoaded) {
        const bgAspect = bgEmbossedImg.width / bgEmbossedImg.height;
        const cAspect = W / H;
        let bw, bh, bx, by;
        if (bgAspect > cAspect) {
          bh = H;
          bw = H * bgAspect;
          bx = -(bw - W) / 2;
          by = 0;
        } else {
          bw = W;
          bh = W / bgAspect;
          bx = 0;
          by = -(bh - H) / 2;
        }
        ctx.drawImage(bgEmbossedImg, bx, by, bw, bh);
      }

      // 2. Elevated Vellum Inner Plaque with Double Royal Borders
      ctx.save();
      ctx.shadowColor = "rgba(43, 24, 24, 0.22)";
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = "rgba(255, 252, 246, 0.91)";
      ctx.beginPath();
      ctx.roundRect(84, 72, W - 168, H - 144, 28);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = "#C59B27";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(84, 72, W - 168, H - 144, 28);
      ctx.stroke();

      ctx.strokeStyle = "rgba(139, 0, 0, 0.28)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(98, 86, W - 196, H - 172, 22);
      ctx.stroke();

      drawCornerFlourish(112, 100, 1, 1);
      drawCornerFlourish(W - 112, 100, -1, 1);
      drawCornerFlourish(112, H - 100, 1, -1);
      drawCornerFlourish(W - 112, H - 100, -1, -1);

      // 3. Top Auspicious Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#C59B27";
      ctx.font = "600 26px 'Noto Serif Devanagari', Georgia, serif";
      ctx.fillText(cfg.couple.auspiciousHeader, W / 2, 146);

      ctx.fillStyle = "#8B0000";
      ctx.font = "400 44px 'Yatra One', 'Noto Serif Devanagari', serif";
      ctx.fillText(cfg.couple.ceremonyTitleDevanagari, W / 2, 198);

      // 4. Delicate Vector Torana Arch Crown above Couple Medallion
      ctx.save();
      ctx.strokeStyle = "#C59B27";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 145, 246);
      ctx.quadraticCurveTo(W / 2 - 55, 218, W / 2, 212);
      ctx.quadraticCurveTo(W / 2 + 55, 218, W / 2 + 145, 246);
      ctx.stroke();
      ctx.fillStyle = "#8B0000";
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(W / 2, 218, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 5. Double-Matted Couple Portrait Arch
      const archW = 330;
      const archH = 395;
      const archX = (W - archW) / 2;
      const archY = 236;
      const radius = archW / 2;

      ctx.save();
      ctx.shadowColor = "rgba(139, 0, 0, 0.24)";
      ctx.shadowBlur = 24;
      ctx.shadowOffsetY = 8;
      ctx.beginPath();
      ctx.moveTo(archX, archY + archH);
      ctx.lineTo(archX, archY + radius);
      ctx.arc(archX + radius, archY + radius, radius, Math.PI, 0, false);
      ctx.lineTo(archX + archW, archY + archH);
      ctx.closePath();
      ctx.fillStyle = "#FFFDF9";
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(archX, archY + archH);
      ctx.lineTo(archX, archY + radius);
      ctx.arc(archX + radius, archY + radius, radius, Math.PI, 0, false);
      ctx.lineTo(archX + archW, archY + archH);
      ctx.closePath();
      ctx.clip();

      if (portraitLoaded) {
        const imgAspect = portraitImg.width / portraitImg.height;
        const boxAspect = archW / archH;
        let dw, dh, dx, dy;
        if (imgAspect > boxAspect) {
          dh = archH;
          dw = archH * imgAspect;
          dx = archX - (dw - archW) / 2;
          dy = archY;
        } else {
          dw = archW;
          dh = archW / imgAspect;
          dx = archX;
          dy = archY;
        }
        ctx.drawImage(portraitImg, dx, dy, dw, dh);
      }
      ctx.restore();

      // Double Arch Border Stroke
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(archX, archY + archH);
      ctx.lineTo(archX, archY + radius);
      ctx.arc(archX + radius, archY + radius, radius, Math.PI, 0, false);
      ctx.lineTo(archX + archW, archY + archH);
      ctx.closePath();
      ctx.strokeStyle = "#C59B27";
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(archX - 8, archY + archH + 6);
      ctx.lineTo(archX - 8, archY + radius);
      ctx.arc(archX + radius, archY + radius, radius + 8, Math.PI, 0, false);
      ctx.lineTo(archX + archW + 8, archY + archH + 6);
      ctx.closePath();
      ctx.strokeStyle = "rgba(139, 0, 0, 0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // 6. Metallic Crimson Gradient Couple Names ("सुशान्त र दीपिका") + Monogram
      const nameGrad = ctx.createLinearGradient(240, 660, 840, 725);
      nameGrad.addColorStop(0, "#5C0000");
      nameGrad.addColorStop(0.5, "#A61717");
      nameGrad.addColorStop(1, "#6D0000");
      ctx.fillStyle = nameGrad;
      ctx.font = "700 76px 'Laila', 'Noto Serif Devanagari', serif";
      ctx.fillText(`${cfg.couple.groomFirstName}  र  ${cfg.couple.brideFirstName}`, W / 2, 718);

      drawHairlineDivider(W / 2 - 140, 750, 95);
      drawHairlineDivider(W / 2 + 140, 750, 95);
      ctx.fillStyle = "#C59B27";
      ctx.font = "700 24px 'Cinzel Decorative', 'Cormorant Garamond', serif";
      ctx.fillText("S  &  D", W / 2, 758);

      // 7. Royal Personalized Recipient Scroll Plaque
      const boxX = 128;
      const boxY = 786;
      const boxW = W - 256;
      const boxH = 148;

      ctx.save();
      ctx.fillStyle = "rgba(139, 0, 0, 0.045)";
      ctx.strokeStyle = "#C59B27";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 20);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(139, 0, 0, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(boxX + 8, boxY + 8, boxW - 16, boxH - 16, 14);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#C59B27";
      ctx.font = "700 22px 'Noto Serif Devanagari', Arial, sans-serif";
      ctx.fillText("सादर निमन्त्रणा  •  CORDIALLY INVITING", W / 2, boxY + 48);

      ctx.fillStyle = "#8B0000";
      const recFontSize = recipient.length > 28 ? 36 : 46;
      ctx.font = `700 ${recFontSize}px 'Noto Serif Devanagari', 'Cormorant Garamond', serif`;
      ctx.fillText(recipient, W / 2, boxY + 108);

      // 8. Two Foil-Accented Date Cards (Wedding Day & Wedding Feast)
      const cardY = 964;
      const cardW = 396;
      const cardH = 264;
      const leftX = 128;
      const rightX = W - 128 - cardW;
      const w = cfg.dates.weddingDay;
      const f = cfg.dates.feastDay;

      // Helper for each Date Card
      function drawDateCard(cx, borderColor, ribbonBg, ribbonText, bsDate, gregDate, dayStr, timeStr, isGoldRibbon) {
        ctx.save();
        ctx.shadowColor = "rgba(43, 24, 24, 0.1)";
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 6;
        ctx.fillStyle = "#FFFDF9";
        ctx.beginPath();
        ctx.roundRect(cx, cardY, cardW, cardH, 20);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(cx, cardY, cardW, cardH, 20);
        ctx.stroke();

        // Top Ribbon Header
        ctx.fillStyle = ribbonBg;
        ctx.beginPath();
        ctx.roundRect(cx, cardY, cardW, 52, [20, 20, 0, 0]);
        ctx.fill();

        ctx.fillStyle = isGoldRibbon ? "#8B0000" : "#FFFDF9";
        ctx.font = "700 22px 'Noto Serif Devanagari', sans-serif";
        ctx.fillText(ribbonText, cx + cardW / 2, cardY + 34);

        ctx.fillStyle = "#2B1818";
        ctx.font = "400 38px 'Yatra One', 'Noto Serif Devanagari', serif";
        ctx.fillText(bsDate, cx + cardW / 2, cardY + 112);

        ctx.fillStyle = "#8B0000";
        ctx.font = "700 26px 'Cormorant Garamond', Georgia, serif";
        ctx.fillText(gregDate, cx + cardW / 2, cardY + 156);

        ctx.fillStyle = "#543A3A";
        ctx.font = "600 21px 'Noto Serif Devanagari', sans-serif";
        ctx.fillText(dayStr, cx + cardW / 2, cardY + 196);

        ctx.fillStyle = "#C59B27";
        ctx.font = "700 22px 'Noto Serif Devanagari', sans-serif";
        ctx.fillText(timeStr, cx + cardW / 2, cardY + 236);
      }

      drawDateCard(leftX, "#8B0000", "#8B0000", "पहिलो दिन • शुभ विवाह", w.bikramSambat, w.gregorianDate, w.dayOfWeek, `लग्न: ${w.time}`, false);
      drawDateCard(rightX, "#C59B27", "rgba(197, 155, 39, 0.22)", "दोस्रो दिन • विवाह भोज", f.bikramSambat, f.gregorianDate, f.dayOfWeek, f.time, true);

      // 9. Stylish Sanskrit Wedding Blessing Quote & Family Crest Footer
      drawHairlineDivider(W / 2, 1250, 290);
      ctx.save();
      ctx.fillStyle = "#C59B27";
      ctx.translate(W / 2, 1250);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();

      // Ornate Sanskrit Blessing Cartouche
      const qX = 148;
      const qY = 1268;
      const qW = W - 296;
      const qH = 82;
      ctx.save();
      ctx.fillStyle = "rgba(197, 155, 39, 0.085)";
      ctx.strokeStyle = "rgba(197, 155, 39, 0.78)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(qX, qY, qW, qH, 16);
      ctx.fill();
      ctx.stroke();

      // Side diamond accents on the quote frame
      ctx.fillStyle = "#8B0000";
      [qX, qX + qW].forEach((dx) => {
        ctx.save();
        ctx.translate(dx, qY + qH / 2);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-4.5, -4.5, 9, 9);
        ctx.restore();
      });
      ctx.restore();

      ctx.fillStyle = "#8B0000";
      ctx.font = "700 27px 'Laila', 'Noto Serif Devanagari', serif";
      ctx.fillText("॥ मङ्गलं भवतु • सखा सप्तपदा भव ॥", W / 2, qY + 38);

      ctx.fillStyle = "#7A5C24";
      ctx.font = "italic 400 18px 'Playfair Display', Georgia, serif";
      ctx.fillText("“Seven sacred steps together for a lifetime of friendship, strength & grace”", W / 2, qY + 67);

      ctx.fillStyle = "#2B1818";
      ctx.font = "600 21px 'Noto Serif Devanagari', serif";
      ctx.fillText("तपाईंको गरिमामय उपस्थितिको हार्दिक अपेक्षा गर्दछौं", W / 2, 1384);

      ctx.fillStyle = "#7A5C24";
      ctx.font = "600 19px 'Noto Serif Devanagari', sans-serif";
      ctx.fillText(cfg.downloadCard.footerNote, W / 2, 1418);
    }

    input.addEventListener("input", () => drawCard(input.value));

    const cardModal = $("card-save-modal");
    const cardModalImg = $("card-modal-img");
    const cardModalClose = $("card-modal-close");
    const cardModalShare = $("card-modal-share");
    const cardModalDl = $("card-modal-dl");
    let currentBlobUrl = "";
    let currentFile = null;

    if (cardModalClose) {
      cardModalClose.addEventListener("click", () => cardModal.classList.add("hidden"));
      cardModal.addEventListener("click", (ev) => {
        if (ev.target.id === "card-save-modal") cardModal.classList.add("hidden");
      });
    }

    if (cardModalShare) {
      cardModalShare.addEventListener("click", async () => {
        if (!currentFile || !navigator.share) return;
        try {
          await navigator.share({
            files: [currentFile],
            title: `${cfg.couple.groomFirstNameEn} & ${cfg.couple.brideFirstNameEn} Wedding Invitation`,
          });
        } catch (_) {}
      });
    }

    downloadBtn.addEventListener("click", () => {
      const rawName = input.value.trim();
      if (!rawName) {
        input.focus();
        statusEl.textContent = "कृपया पहिले निमन्त्रित व्यक्तिको नाम लेख्नुहोस्!";
        statusEl.classList.remove("hidden");
        return;
      }

      drawCard(rawName);
      const slug = rawName.trim().replace(/\s+/g, "-").replace(/[\\/:*?"<>|]/g, "") || "Guest";
      const fileName = `${cfg.downloadCard.filePrefix}-${slug}.jpg`;

      try {
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              statusEl.textContent = "कार्ड तयार गर्न सकिएन — कृपया पुनः प्रयास गर्नुहोस्।";
              statusEl.classList.remove("hidden");
              return;
            }

            if (currentBlobUrl) {
              URL.revokeObjectURL(currentBlobUrl);
            }
            currentBlobUrl = URL.createObjectURL(blob);
            currentFile = new File([blob], fileName, { type: "image/jpeg" });

            // Populate in-page iOS/Android friendly preview modal
            cardModalImg.src = currentBlobUrl;
            cardModalDl.href = currentBlobUrl;
            cardModalDl.download = fileName;

            const canNativeShare =
              typeof navigator.canShare === "function" &&
              navigator.canShare({ files: [currentFile] });
            if (canNativeShare) {
              cardModalShare.classList.remove("hidden");
            } else {
              cardModalShare.classList.add("hidden");
            }

            cardModal.classList.remove("hidden");

            // Auto-trigger Blob download on non-iOS browsers without opening broken data: tabs
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
              (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
            if (!isIOS) {
              const a = document.createElement("a");
              a.href = currentBlobUrl;
              a.download = fileName;
              document.body.appendChild(a);
              a.click();
              a.remove();
            }

            statusEl.textContent = `"${rawName}" को नामसहित निमन्त्रणा कार्ड तयार भयो!`;
            statusEl.classList.remove("hidden");
            launchConfetti();
          },
          "image/jpeg",
          0.95
        );
      } catch (err) {
        statusEl.textContent = "JPEG डाउनलोडको लागि http://localhost:8000 वा HTTPS बाट खोल्नुहोस्।";
        statusEl.classList.remove("hidden");
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => drawCard(input.value));
    } else {
      drawCard(input.value);
    }
  }

  // --------------------------------------------------------------------------
  // COPY VENUE ADDRESS & AMBIENT FLOATING PETALS
  // --------------------------------------------------------------------------
  function bindCopyAddress(btnId, venueObj) {
    const btn = $(btnId);
    if (!btn || !venueObj) return;
    btn.addEventListener("click", async () => {
      const fullAddr = `${venueObj.name}, ${venueObj.address}`;
      try {
        await navigator.clipboard.writeText(fullAddr);
        btn.textContent = "कपी भयो ✓";
      } catch (_) {
        btn.textContent = venueObj.address;
      }
      setTimeout(() => {
        btn.textContent = "ठेगाना कपी";
      }, 2200);
    });
  }

  function initCopyAddress() {
    bindCopyAddress("copy-address-btn", cfg.venue);
    bindCopyAddress("copy-feast-address-btn", cfg.feastVenue);
  }

  function initAmbientPetals() {
    const canvas = $("ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    function resize() {
      canvas.width = canvas.offsetWidth || 430;
      canvas.height = canvas.offsetHeight || 880;
    }
    resize();
    window.addEventListener("resize", resize);

    const petalPalette = [
      { base: "#9E1324", tip: "#C92A3E" }, // Deep bridal rose crimson
      { base: "#B22222", tip: "#DF4E5A" }, // Velvet red rose petal
      { base: "#8B0000", tip: "#B92B38" }, // Sindoor rose petal
      { base: "#D4881C", tip: "#F2BC4B" }, // Marigold / Sayapatri petal
    ];

    const petals = Array.from({ length: 16 }, (_, i) => {
      const palette = petalPalette[i % petalPalette.length];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4.5 + 5.5,
        vy: Math.random() * 0.48 + 0.28,
        vx: Math.random() * 0.26 - 0.13,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        flutterPhase: Math.random() * Math.PI * 2,
        isBlossom: i % 5 === 0,
        colorBase: palette.base,
        colorTip: palette.tip,
        alpha: Math.random() * 0.34 + 0.34,
      };
    });

    function drawRosePetal(p) {
      const s = p.size;
      const grad = ctx.createLinearGradient(0, -s, 0, s);
      grad.addColorStop(0, p.colorTip);
      grad.addColorStop(1, p.colorBase);
      ctx.fillStyle = grad;

      // Sculpted curved rose-petal silhouette (notched heart-teardrop curve)
      ctx.beginPath();
      ctx.moveTo(0, s);
      ctx.bezierCurveTo(-s * 0.95, s * 0.35, -s * 0.9, -s * 0.7, -s * 0.18, -s * 0.85);
      ctx.quadraticCurveTo(0, -s * 0.62, s * 0.18, -s * 0.85);
      ctx.bezierCurveTo(s * 0.9, -s * 0.7, s * 0.95, s * 0.35, 0, s);
      ctx.closePath();
      ctx.fill();
    }

    function drawMiniBlossom(p) {
      const s = p.size * 0.52;
      ctx.fillStyle = p.colorTip;
      for (let k = 0; k < 5; k += 1) {
        ctx.save();
        ctx.rotate((k * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.85, s * 0.45, s * 0.75, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#FFE699";
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.32, 0, Math.PI * 2);
      ctx.fill();
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach((p) => {
        p.y += p.vy;
        p.swayPhase += 0.016;
        p.flutterPhase += 0.028;
        p.rot += p.vRot;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.32;

        if (p.y > canvas.height + 16) {
          p.y = -16;
          p.x = Math.random() * canvas.width;
        }
        if (p.x > canvas.width + 16) p.x = -16;
        if (p.x < -16) p.x = canvas.width + 16;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // Gentle 3D tumble flutter
        ctx.scale(1, 0.55 + 0.45 * Math.cos(p.flutterPhase));
        if (p.isBlossom) {
          drawMiniBlossom(p);
        } else {
          drawRosePetal(p);
        }
        ctx.restore();
      });
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    hydrateContent();
    initDoors();
    initScrollAndObservers();
    initVenueMap();
    initCopyAddress();
    initCalendarDownload();
    updateTimers();
    setInterval(updateTimers, 1000);
    initMemoryWall();
    initQuiz();
    initPersonalizedDownload();
    initAmbientPetals();
  });
})();
