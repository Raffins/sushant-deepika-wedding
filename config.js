/**
 * ============================================================================
 * HINDU & NEWARI DIGITAL WEDDING INVITATION — CONFIGURATION FILE
 * ============================================================================
 */

window.WEDDING_CONFIG = {
  // 1. Couple & Monogram
  couple: {
    groomFirstName: "सुशान्त",
    groomFirstNameEn: "Sushant",
    groomFullName: "सुशान्त श्रेष्ठ",
    brideFirstName: "दीपिका",
    brideFirstNameEn: "Deepika",
    brideFullName: "दीपिका शिख्रकार",
    monogram: "सु र दी",
    monogramEn: "S & D",
    auspiciousHeader: "|| श्री गणेशाय नमः ||",
    ceremonyTitleDevanagari: "शुभ विवाह प्रीति भोज निमन्त्रणा",
    invitationVerse:
      "आदरणीय बुवाआमा, मान्यजन तथा पितृहरूको आशीर्वादले सुशान्त र दीपिकाको पावन विवाह उपलक्ष्यमा आयोजित प्रीति भोज समारोहमा यहाँको गरिमामय उपस्थितिको हार्दिक निमन्त्रणा गर्दछौं।",
    portraitImage: "assets/couple-portrait.jpg",
    blessingImage: "assets/couple-blessing.jpg",
  },

  // 2. Family Blessings (Two-Column Layout in Hero)
  families: {
    groom: {
      heading: "वर पक्ष • Groom",
      familyName: "श्रेष्ठ परिवार",
      grandparents: "श्री पुष्पलाल र श्रीमती शान्ति श्रेष्ठका सुपुत्र",
      parents: "दाजु: श्री प्रशान्त श्रेष्ठ",
      residence: "बलम्बु, चन्द्रागिरि",
    },
    bride: {
      heading: "वधू पक्ष • Bride",
      familyName: "शिख्रकार परिवार",
      grandparents: "श्री इन्द्र र श्रीमती लक्ष्मी शिख्रकारकी नातिनी",
      parents: "श्री विक्रम र श्रीमती कमला शिख्रकारकी सुपुत्री",
      residence: "बसन्तपुर, काठमाडौँ",
    },
  },

  // 3. Party / Wedding Feast Date (3 Magh 2083)
  feastDay: {
    badge: "शुभ विवाह प्रीति भोज",
    title: "भव्य नेवारी तथा प्रीति भोज",
    bikramSambat: "३ माघ २०८३",
    bikramSambatEn: "3 Magh 2083 BS",
    gregorianDate: "Jan 17, 2027",
    dayOfWeek: "आइतबार • Sunday",
    time: "दिउँसो १:०० – साँझ ७:३०",
    timeEn: "1:00 PM – 7:30 PM",
    timeLabel: "भोज समय",
    isoStart: "2027-01-17T13:00:00+05:45",
    isoEnd: "2027-01-17T19:30:00+05:45",
  },

  // 4. Party Palace Venue & Map Coordinates
  feastVenue: {
    name: "चन्द्रागिरि पार्टी प्यालेस",
    subVenue: "विवाह भोज तथा प्रीति भोज स्थल",
    address: "सतुङ्गल–बलम्बु मार्ग, चन्द्रागिरि, काठमाडौँ",
    coordinates: {
      lat: 27.6902,
      lng: 85.2615,
    },
    googleMapsUrl: "https://maps.google.com/?q=27.6902,85.2615",
    landmarks: "कलंकी–थानकोट मार्ग नजिकै • पर्याप्त पार्किङ सुविधा",
  },

  // 5. Countdown Quote
  countdown: {
    sanskritQuote: "सप्तपदी — सखा सप्तपदा भव",
    translation:
      "सात पावन कदमसँगै जीवनभरको मित्रता, शक्ति र समर्पण।",
  },

  // 6. Unforgettable Memory Upload Section (Google Drive + Sheet Sync)
  memoryWall: {
    heading: "अविस्मरणीय सम्झना",
    subtitle:
      "दुलाहा वा दुलहीसँगका रमाइला पुराना तस्बिर वा शुभकामना सन्देश अहिले नै साझा गर्नुहोस्!",
    uploadWebhookUrl:
      "https://script.google.com/macros/s/AKfycbxOZj4Kv3rDnb_bTbMPi2iHCA4QyZDualhohBcSLh_viYhf-X1Dw-SyjFVVVICdRL-j/exec",
  },

  // 7. Personalized JPEG Invitation Card Download Settings
  downloadCard: {
    footerNote: "प्रार्थी: समस्त श्रेष्ठ तथा शिख्रकार परिवार",
    filePrefix: "Sushant-Deepika-Party-Invitation",
  },

  // 8. Audio Settings
  audio: {
    src: "audio.mp3",
  },
};
