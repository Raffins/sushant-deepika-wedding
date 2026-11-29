/**
 * ============================================================================
 * HINDU & NEWARI DIGITAL WEDDING INVITATION — CONFIGURATION FILE (NEPALI FIRST)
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
    ceremonyTitleDevanagari: "शुभ विवाह निमन्त्रणा",
    invitationVerse:
      "आदरणीय बुवाआमा, मान्यजन तथा पितृहरूको आशीर्वादले हामी दुईको पावन विवाह समारोहमा यहाँको गरिमामय उपस्थितिको हार्दिक निमन्त्रणा गर्दछौं।",
    invitationVerseEn:
      "With the blessings of our parents & elders, we cordially invite you to grace our sacred union.",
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

  // 3. Two Separate Days: Wedding Day (2 Magh) & Party / Feast (3 Magh)
  dates: {
    weddingDay: {
      badge: "पहिलो दिन • शुभ विवाह",
      title: "विवाह समारोह",
      bikramSambat: "२ माघ २०८३",
      bikramSambatEn: "2 Magh 2083",
      gregorianDate: "Jan 16, 2027",
      dayOfWeek: "शनिबार • Saturday",
      time: "बिहान १०:३० बजे",
      timeEn: "10:30 AM",
      timeLabel: "शुभ लग्न (Muhurta)",
      isoStart: "2027-01-16T09:30:00+05:45",
      isoEnd: "2027-01-16T16:30:00+05:45",
      venueName: "बलम्बु, चन्द्रागिरि, काठमाडौँ",
    },
    feastDay: {
      badge: "दोस्रो दिन • विवाह भोज",
      title: "प्रीति भोज (Party)",
      bikramSambat: "३ माघ २०८३",
      bikramSambatEn: "3 Magh 2083",
      gregorianDate: "Jan 17, 2027",
      dayOfWeek: "आइतबार • Sunday",
      time: "दिउँसो १:०० – ७:३०",
      timeEn: "1:00 PM – 7:30 PM",
      timeLabel: "नेवारी भोज र प्रीति भोज",
      isoStart: "2027-01-17T13:00:00+05:45",
      isoEnd: "2027-01-17T19:30:00+05:45",
      venueName: "बलम्बु, चन्द्रागिरि, काठमाडौँ",
    },
  },

  // 4. Venue & Navigation
  venue: {
    name: "बलम्बु, चन्द्रागिरि",
    subVenue: "विवाह तथा प्रीति भोज स्थल",
    address: "बलम्बु, चन्द्रागिरि नगरपालिका, काठमाडौँ",
    coordinates: {
      lat: 27.69156,
      lng: 85.24745,
    },
    googleMapsUrl: "https://maps.google.com/?q=27.69156,85.24745",
    landmarks: "चन्द्रागिरि नगरपालिका • कलंकी–थानकोट मार्ग नजिकै",
  },

  // 5. Countdown Quote
  countdown: {
    sanskritQuote: "सप्तपदी — सखा सप्तपदा भव",
    translation:
      "सात पावन कदमसँगै जीवनभरको मित्रता, शक्ति र समर्पण।",
  },

  // 6. Wedding Ceremonies & Feast Schedule (Across Two Separate Days)
  rituals: [
    {
      dayTag: "पहिलो दिन • २ माघ",
      time: "बिहान ०९:३०",
      title: "जन्ती आगमन र ग्वय् दायेगु",
      subtitle: "Janti & Betel-Nut Welcome",
      description:
        "धिमे र पञ्चैबाजाको मंगल धुनसहित जन्ती आगमन तथा परम्परागत नेवारी ग्वय् दायेगु स्वागत संस्कार।",
    },
    {
      dayTag: "पहिलो दिन • २ माघ",
      time: "बिहान १०:३०",
      title: "स्वयम्भु / कन्यादान र सिन्दुरदान",
      subtitle: "Vedic & Newari Rites",
      description:
        "शुभ लग्नमा वैदिक तथा नेवारी विधिअनुसार वरमाला, कन्यादान र पावन सिन्दुरदान समारोह।",
    },
    {
      dayTag: "पहिलो दिन • २ माघ",
      time: "दिउँसो ०१:३०",
      title: "सगुन र पारिवारिक सम्य् बजि",
      subtitle: "Sagun & Samay Baji",
      description:
        "खें सगुन आशीर्वाद तथा परम्परागत नेवारी सम्य् बजि ग्रहण कार्यक्रम।",
    },
    {
      dayTag: "दोस्रो दिन • ३ माघ",
      time: "दिउँसो ०१:००",
      title: "विवाह भोज र प्रीति भोज",
      subtitle: "Grand Newari Bhoye",
      description:
        "इष्टमित्र र आफन्तजनहरूको सम्मानमा भव्य नेवारी भोज, संगीत र रमाइलो रात्रिभोज।",
    },
  ],

  // 7. Traditional Feast Highlights (Day 2 Feast Menu)
  feast: [
    {
      category: "सगुन र स्वागत",
      nepali: "Sagun & Welcome",
      badge: "शुभ सुरुवात",
      items: [
        "खें सगुन (उसिनेको अण्डा, माछा, बारा, वः र ऐला/थ्वँ)",
        "मसलादार अलैंची चिया र केसर बदाम शर्बत",
        "परम्परागत नेवारी खाजा र स्वागत पेय",
      ],
    },
    {
      category: "मुख्य भोज (३ माघ)",
      nepali: "Royal Newari Bhoye",
      badge: "शाही थाली",
      items: [
        "चतामरी, हाकु छोइला, कचिला र बारा",
        "शाही पुलाउ, मटन रोगन र पनिर मखनी",
        "आलु तामा, कालो दाल र मुस्ताङ साग",
      ],
    },
    {
      category: "मिष्ठान्न (मिठाई)",
      nepali: "Desserts",
      badge: "मधुर समापन",
      items: [
        "भक्तपुरको प्रसिद्ध जुजु धौ (राजा दही)",
        "तातो केसर लालमोहन र रसबरी",
        "परम्परागत लाखामरी र मिठो पान",
      ],
    },
  ],

  // 8. Unforgettable Memory Upload Section (Google Drive + Sheet Sync)
  memoryWall: {
    heading: "अविस्मरणीय सम्झना",
    subtitle:
      "दुलाहा वा दुलहीसँगका रमाइला पुराना तस्बिरहरू अहिले नै अपलोड गरी सम्झना भित्तामा सजाउनुहोस्!",
    // Deploy google-apps-script.gs as a Web App and paste its URL below to save
    // all guest photos directly to your Google Drive folder and share them live:
    uploadWebhookUrl: "",
  },

  // 9. Cultural Trivia / Icebreaker (3 Questions in Nepali)
  quiz: [
    {
      question: "परम्परागत नेवारी 'खें सगुन' ले के को प्रतीक जनाउँछ?",
      options: [
        "पञ्चतत्त्वको सन्तुलन, शुभ साइत र सौभाग्यको आशीर्वाद",
        "वर्षा ऋतुको सुरुवात",
        "मध्यरातको नृत्य प्रतियोगिता",
      ],
      correctIndex: 0,
      fact: "खें सगुनमा रहने अण्डा, माछा, बारा, मासु र ऐला/थ्वँ ले पञ्चतत्त्व (पृथ्वी, जल, अग्नि, वायु, आकाश) को प्रतिनिधित्व गर्दछन्!",
    },
    {
      question: "'ग्वय् दायेगु' संस्कारमा मान्यजनको सम्मानका लागि के अर्पण गरिन्छ?",
      options: [
        "केराको पातमा बेरिएको चाँदीको सिक्का",
        "सुपारी (ग्वय्) सजाइएको सगुन थाली",
        "ढाकाको रुमाल मात्र",
      ],
      correctIndex: 1,
      fact: "दश गोटा सिङ्गो सुपारी (ग्वय्) अर्पण गर्ने चलन दुई परिवारबीचको आजीवन आत्मीय सम्बन्ध र सम्मानको प्रतीक हो।",
    },
    {
      question: "नेवारी परम्परागत पोशाकमा दुलाहाले काँधमा ओढ्ने सेतो र रातो किनारा भएको कपडालाई के भनिन्छ?",
      options: [
        "हाकु पटासी",
        "खस्तो / गा (Khasto)",
        "सिरबन्दी",
      ],
      correctIndex: 1,
      fact: "कालो दौरा सुरुवाल र भादगाउँले टोपीमाथि ओढिने सेतो-रातो खस्तो (गा) ले नेवारी दुलाहाको शोभा बढाउँछ!",
    },
  ],

  // 10. Personalized JPEG Invitation Card Download Settings
  downloadCard: {
    footerNote: "प्रार्थी: समस्त श्रेष्ठ तथा शिख्रकार परिवार",
    filePrefix: "Sushant-Deepika-Wedding-Invitation",
  },

  // 11. Audio Settings
  audio: {
    src: "audio.mp3",
  },
};
