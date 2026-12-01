/* ==========================================================================
   EVENTORA — Full-Service Event Management & Design Studio
   Frontend Application Script (Vanilla JS + jQuery + Bootstrap 5)
   ========================================================================== */

(function ($) {
  "use strict";

  /* ==========================================================================
     CENTRALIZED SOCIAL MEDIA CONFIGURATION
     Replace the placeholder URLs below with your official social media links.
     Set any `url` to "" to hide that icon cleanly from the footer.
     ========================================================================== */
  const SOCIAL_LINKS_CONFIG = [
    {
      key: "instagram",
      label: "Instagram",
      icon: "bi-instagram",
      url: "https://www.instagram.com/your-eventora-handle/",
    },
    {
      key: "facebook",
      label: "Facebook",
      icon: "bi-facebook",
      url: "https://www.facebook.com/your-eventora-page/",
    },
    {
      key: "pinterest",
      label: "Pinterest",
      icon: "bi-pinterest",
      url: "https://www.pinterest.com/your-eventora-boards/",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      icon: "bi-linkedin",
      url: "https://www.linkedin.com/company/your-eventora-agency/",
    },
    {
      key: "tiktok",
      label: "TikTok",
      icon: "bi-tiktok",
      url: "https://www.tiktok.com/@your-eventora-handle",
    },
  ];

  const DEMO_STORAGE_KEYS = {
    inquiries: "eventora_demo_inquiries",
    contacts: "eventora_demo_contacts",
    newsletter: "eventora_demo_newsletter",
  };

  const state = {
    services: [],
    projects: [],
    packages: [],
    testimonials: [],
    team: [],
    activeProjectCategory: "All",
    projectRequestSeq: 0,
    activeProcessIndex: 0,
    activeMoodboardKey: "elegant-wedding",
    activeTestimonialIndex: 0,
    activeGalleryCategory: "All",
    filteredGalleryItems: [],
    activeLightboxIndex: 0,
    wizardStep: 1,
    isSubmittingInquiry: false,
    isSubmittingContact: false,
    isSubmittingNewsletter: false,
    timers: {
      inquiryReset: null,
      inquiryCountdown: null,
      contactReset: null,
      contactCountdown: null,
      newsletterReset: null,
    },
    memorySubmissions: {
      eventora_demo_inquiries: [],
      eventora_demo_contacts: [],
      eventora_demo_newsletter: [],
    },
  };

  const PROCESS_STEPS = [
    {
      num: "01",
      title: "Discovery",
      phase: "Phase 01 · Alignment & Brief",
      summary:
        "We begin by listening closely to your occasion, guest hospitality priorities, cultural traditions, and practical scope—translating initial ideas into a clear studio brief.",
      deliverables: [
        "Initial discovery consultation",
        "Guest count & venue parameter mapping",
        "Budget framework & timeline targets",
        "Recommended package scope",
      ],
    },
    {
      num: "02",
      title: "Concept & Design",
      phase: "Phase 02 · Visual Architecture",
      summary:
        "Our creative designers compose bespoke moodboards, material swatches, floral palettes, and spatial floor plans so you can see the entire atmosphere before production begins.",
      deliverables: [
        "Bespoke color & texture moodboard",
        "Venue layout & seating zoning",
        "Floral, linen & tableware pairing",
        "Lighting warmth & stage blueprint",
      ],
    },
    {
      num: "03",
      title: "Planning & Logistics",
      phase: "Phase 03 · Vendors & Run-of-Show",
      summary:
        "We source and align trusted florists, caterers, lighting engineers, and hospitality vendors—locking contracts, arrival windows, and contingency schedules.",
      deliverables: [
        "Curated vendor shortlisting & alignment",
        "Minute-by-minute master timeline",
        "Site walkthroughs & technical specs",
        "Weather & acoustic contingency plans",
      ],
    },
    {
      num: "04",
      title: "Production & Styling",
      phase: "Phase 04 · Build & Transformation",
      summary:
        "In the days and hours leading up to doors opening, our production crew oversees stage carpentry, rigging, floral sculpture, candle placement, and lighting calibration.",
      deliverables: [
        "Architectural staging & backdrop install",
        "On-site floral & table styling",
        "2700K–3200K lighting focus & dimming cues",
        "Sound check & AV rehearsal",
      ],
    },
    {
      num: "05",
      title: "Event Coordination",
      phase: "Phase 05 · Seamless On-Site Direction",
      summary:
        "On event day, our floor directors manage guest arrival, family cues, keynote timing, and catering transitions quietly behind the scenes.",
      deliverables: [
        "Dedicated lead planner & floor coordinators",
        "VIP & family hospitality concierge",
        "Stage, music & dining cue calling",
        "Real-time vendor troubleshooting",
      ],
    },
    {
      num: "06",
      title: "Final Experience",
      phase: "Phase 06 · Unforgettable Hosting",
      summary:
        "You step into a calm, luminous room ready to welcome your guests—experiencing every toast, ceremony, and celebration completely present while we handle load-out wrap.",
      deliverables: [
        "Stress-free hosting from entry to farewell",
        "Coordinated post-event dismantle & wrap",
        "Heirloom keepsake & decor handover",
        "Post-event vendor settlement summary",
      ],
    },
  ];

  const MOODBOARDS = [
    {
      key: "elegant-wedding",
      label: "Elegant Wedding",
      eventType: "Wedding",
      title: "Ivory Limestone & Tapered Candlelight",
      summary:
        "Timeless architectural serenity pairing tall white floral colonnades with warm brass tapers and Belgian linen.",
      image: "/static/images/agency-ivory-wedding.jpg",
      swatches: [
        { name: "Soft Ivory", hex: "#F8F5F0" },
        { name: "Warm Champagne", hex: "#E8D8C3" },
        { name: "Dusty Rose", hex: "#C9A7A2" },
        { name: "Muted Burgundy", hex: "#743D4B" },
        { name: "Deep Espresso", hex: "#211C1A" },
      ],
      floral: "White garden roses, phalaenopsis orchids, olive branches",
      lighting: "2700K warm architectural uplighting & crystal chandelier dim",
      venueStyle: "Heritage ballroom or glass conservatory",
      tableStyling: "Unbleached linen runners, brushed brass tapers, calligraphy menus",
    },
    {
      key: "modern-corporate",
      label: "Modern Corporate",
      eventType: "Corporate Event",
      title: "Daylight Executive & Architectural Timber",
      summary:
        "Tailored executive hospitality built around clean sightlines, oak staging, and natural acoustic greenery.",
      image: "/static/images/event-business.jpg",
      swatches: [
        { name: "Warm Limestone", hex: "#F4EFE6" },
        { name: "Natural Oak", hex: "#C7AA88" },
        { name: "Slate Espresso", hex: "#2A2421" },
        { name: "Sage Leaf", hex: "#7D8471" },
        { name: "Burgundy Accent", hex: "#743D4B" },
      ],
      floral: "Architectural greenery, white calla lilies in stone vessels",
      lighting: "Crisp daylight fill paired with subtle warm stage key light",
      venueStyle: "Sunlit convention pavilion or executive glass atrium",
      tableStyling: "Tailored matte charcoal place cards, ceramic glassware",
    },
    {
      key: "garden-celebration",
      label: "Garden Celebration",
      eventType: "Mehndi / Baraat / Walima",
      title: "Saffron Courtyard & Pierced-Brass Glow",
      summary:
        "Vibrant courtyard warmth balanced with dusty rose textiles, marigold rafters, and low velvet seating.",
      image: "/static/images/agency-mehndi-garden.jpg",
      swatches: [
        { name: "Marigold Silk", hex: "#D69B3A" },
        { name: "Dusty Rose", hex: "#C9A7A2" },
        { name: "Saffron Burgundy", hex: "#743D4B" },
        { name: "Warm Ivory", hex: "#F8F5F0" },
        { name: "Antique Brass", hex: "#9E7E4F" },
      ],
      floral: "Marigold garlands, blush spray roses, jasmine strings",
      lighting: "Suspended pierced-brass lanterns & overhead festoon strands",
      venueStyle: "Open-air heritage lawn or walled courtyard garden",
      tableStyling: "Embroidered runners, hammered brass platters, bolster cushions",
    },
    {
      key: "luxury-birthday",
      label: "Luxury Birthday",
      eventType: "Birthday",
      title: "Twilight Conservatory Supper",
      summary:
        "An intimate milestone dinner under living botanicals, glowing beeswax candles, and deep burgundy florals.",
      image: "/static/images/agency-luxury-birthday.jpg",
      swatches: [
        { name: "Burgundy Dahlia", hex: "#743D4B" },
        { name: "Blush Peony", hex: "#D9B8B2" },
        { name: "Champagne", hex: "#E8D8C3" },
        { name: "Botanical Moss", hex: "#505A47" },
        { name: "Night Espresso", hex: "#211C1A" },
      ],
      floral: "Burgundy dahlias, blush ranunculus, trailing smilax vines",
      lighting: "Pure candlelight centerpiece glow with canopy micro-lights",
      venueStyle: "Private botanical glasshouse or courtyard terrace",
      tableStyling: "Hand-painted place menus, cut crystal goblets, oak chairs",
    },
    {
      key: "minimalist-dinner",
      label: "Minimalist Dinner",
      eventType: "Private Party",
      title: "Monochrome Linen & Candlelight Study",
      summary:
        "Quiet, gallery-like restraint for intimate anniversaries, executive board dinners, and family toasts.",
      image: "/static/images/gallery-soiree.jpg",
      swatches: [
        { name: "Chalk Ivory", hex: "#F8F5F0" },
        { name: "Oatmeal Linen", hex: "#DDD0BE" },
        { name: "Warm Grey", hex: "#B7B0A7" },
        { name: "Deep Charcoal", hex: "#211C1A" },
        { name: "Amber Flame", hex: "#C88A4B" },
      ],
      floral: "Single-variety white sweet peas and sculptural branches",
      lighting: "Low-glare pin spots over centerpiece vessels & warm tapers",
      venueStyle: "Private dining salon or restored heritage loft",
      tableStyling: "Pressed cotton napkins, stoneware plates, brass flatware",
    },
    {
      key: "product-launch",
      label: "Product Launch",
      eventType: "Product Launch",
      title: "Travertine Gallery & Botanical Reveal",
      summary:
        "Sculptural stone plinths and natural daylight crafted for press previews, influencer walkthroughs, and brand storytelling.",
      image: "/static/images/agency-product-launch.jpg",
      swatches: [
        { name: "Travertine Stone", hex: "#E4D7C5" },
        { name: "Gallery White", hex: "#F8F5F0" },
        { name: "Brushed Brass", hex: "#B6935E" },
        { name: "Rosewood", hex: "#743D4B" },
        { name: "Obsidian Ink", hex: "#211C1A" },
      ],
      floral: "Minimalist sculptural anthurium and dried botanical stems",
      lighting: "Focused museum track spots with natural window wash",
      venueStyle: "Contemporary gallery space or architectural showroom",
      tableStyling: "Monolithic stone pedestals, embossed press gift boxes",
    },
  ];

  const GALLERY_ITEMS = [
    {
      id: "GAL-01",
      title: "Alabaster Ballroom Reception",
      category: "Weddings",
      aspect: "portrait",
      image: "/static/images/agency-ivory-wedding.jpg",
      description: "Tall ivory floral columns and tapered candlelight styled for a 320-guest evening Walima.",
    },
    {
      id: "GAL-02",
      title: "Courtyard Floral Archway",
      category: "Decor",
      aspect: "compact",
      image: "/static/images/gallery-floral-arch.jpg",
      description: "Sculptural limestone archway dressed with ivory garden roses, dusty rose ranunculus, and brass lanterns.",
    },
    {
      id: "GAL-03",
      title: "Glass Conservatory Gala",
      category: "Corporate",
      aspect: "square",
      image: "/static/images/hero-gala.jpg",
      description: "Formal evening corporate awards dinner hosted inside a chandelier-lit conservatory.",
    },
    {
      id: "GAL-04",
      title: "Walled Terrace Supper",
      category: "Private Celebrations",
      aspect: "compact",
      image: "/static/images/gallery-private-soiree.jpg",
      description: "Intimate twilight birthday gathering along an oak banquet table beneath warm festoon string lights.",
    },
    {
      id: "GAL-05",
      title: "Curved Limestone Brand Lounge",
      category: "Product Launches",
      aspect: "tall",
      image: "/static/images/gallery-brand-pavilion.jpg",
      description: "Travertine display plinths and brushed brass spotlights curated for a luxury brand reveal.",
    },
    {
      id: "GAL-06",
      title: "Calligraphy & Crystal Setting",
      category: "Event Styling",
      aspect: "portrait",
      image: "/static/images/gallery-tablescape-styling.jpg",
      description: "Belgian linen, hand-calligraphed menus, beeswax tapers, and crystal glassware dressed for evening service.",
    },
    {
      id: "GAL-07",
      title: "Estate Lawn Floral Pergola",
      category: "Weddings",
      aspect: "compact",
      image: "/static/images/gallery-wedding.jpg",
      description: "Long outdoor banquet tables framed by timber floral arches and warm festoon glow.",
    },
    {
      id: "GAL-08",
      title: "Saffron Courtyard Mehndi",
      category: "Decor",
      aspect: "portrait",
      image: "/static/images/agency-mehndi-garden.jpg",
      description: "Marigold overhead rafters, dusty rose textiles, and pierced-brass lanterns at dusk.",
    },
    {
      id: "GAL-09",
      title: "Executive Summit Pavilion",
      category: "Corporate",
      aspect: "compact",
      image: "/static/images/event-business-summit.jpg",
      description: "Structured keynote stage and executive hospitality flow for annual leadership summits.",
    },
    {
      id: "GAL-10",
      title: "Botanical Milestone Dinner",
      category: "Private Celebrations",
      aspect: "portrait",
      image: "/static/images/agency-luxury-birthday.jpg",
      description: "Candlelit glasshouse celebration with burgundy dahlias and custom calligraphy menus.",
    },
    {
      id: "GAL-11",
      title: "Travertine Press Showcase",
      category: "Product Launches",
      aspect: "compact",
      image: "/static/images/agency-product-launch.jpg",
      description: "Bespoke stone plinth displays and curated editorial lighting for a luxury product unveil.",
    },
    {
      id: "GAL-12",
      title: "Linen & Candlelight Study",
      category: "Event Styling",
      aspect: "compact",
      image: "/static/images/gallery-soiree.jpg",
      description: "Refined tableware, unbleached linen, and balanced amber illumination for intimate dinners.",
    },
    {
      id: "GAL-13",
      title: "Rosewood & Limestone Banquet",
      category: "Weddings",
      aspect: "square",
      image: "/static/images/portfolio-rosewood-reception.jpg",
      description: "Dusty rose floral installations framing vaulted limestone arches and candlelit oak dining tables.",
    },
    {
      id: "GAL-14",
      title: "Architectural Lighting Plot",
      category: "Decor",
      aspect: "compact",
      image: "/static/images/blog-lighting.jpg",
      description: "Layered architectural warm lighting design transforming neutral reception rooms.",
    },
    {
      id: "GAL-15",
      title: "Walnut Salon Board Dinner",
      category: "Corporate",
      aspect: "portrait",
      image: "/static/images/portfolio-executive-dinner.jpg",
      description: "Private executive dining salon styled with monolithic walnut tables and quiet amber candlelight.",
    },
    {
      id: "GAL-16",
      title: "Terracotta Courtyard Anniversary",
      category: "Private Celebrations",
      aspect: "square",
      image: "/static/images/portfolio-autumn-anniversary.jpg",
      description: "Stone terrace anniversary dinner accented with burnt-sienna roses and five-arm brass candelabras.",
    },
    {
      id: "GAL-17",
      title: "Maison Solis Atelier Reveal",
      category: "Product Launches",
      aspect: "square",
      image: "/static/images/portfolio-atelier-showcase.jpg",
      description: "Sunlit limestone gallery installation unveiling signature fragrance collections to press and collectors.",
    },
    {
      id: "GAL-18",
      title: "Stoneware & Botanical Brunch",
      category: "Event Styling",
      aspect: "square",
      image: "/static/images/blog-sustainable.jpg",
      description: "Tactile morning tablescape blending speckled ceramics, dried poppy pods, and beeswax tapers.",
    },
    {
      id: "GAL-19",
      title: "Twilight Glass-Orb Ceremony",
      category: "Weddings",
      aspect: "landscape",
      image: "/static/images/portfolio-celestial-engagement.jpg",
      description: "Raw silk dusk canopy illuminated by dozens of suspended glass tea-light spheres and delphinium columns.",
    },
    {
      id: "GAL-20",
      title: "Suspended Botanical Cloud",
      category: "Decor",
      aspect: "landscape",
      image: "/static/images/portfolio-spring-exhibition.jpg",
      description: "Floating wisteria, cherry blossom, and eucalyptus canopy suspended beneath a glass conservatory roof.",
    },
    {
      id: "GAL-21",
      title: "Meridian Architectural Awards",
      category: "Corporate",
      aspect: "landscape",
      image: "/static/images/archive-gala.jpg",
      description: "Monumental museum atrium bathed in warm rose-amber washes for 500 black-tie corporate guests.",
    },
    {
      id: "GAL-22",
      title: "Skyline Heritage Birthday",
      category: "Private Celebrations",
      aspect: "landscape",
      image: "/static/images/event-lifestyle-rooftop.jpg",
      description: "Destination stone rooftop birthday supper framed by olive-branch garlands and twilight skyline views.",
    },
    {
      id: "GAL-23",
      title: "Nexus Keynote Launch Stage",
      category: "Product Launches",
      aspect: "landscape",
      image: "/static/images/event-tech-nexus.jpg",
      description: "Architectural LED keynote production engineered for crisp product demonstrations and live press feeds.",
    },
    {
      id: "GAL-24",
      title: "Atelier Swatch & Table Prep",
      category: "Event Styling",
      aspect: "landscape",
      image: "/static/images/story-studio.jpg",
      description: "Behind-the-scenes studio styling pairing woven linen textures, seasonal florals, and porcelain settings.",
    },
    {
      id: "GAL-25",
      title: "Candlelit Courtyard Ceremony",
      category: "Weddings",
      aspect: "tall",
      image: "/static/images/gallery-wedding-aisle.jpg",
      description: "Ivory garden rose garlands cascading down carved stone steps lined with glass hurricane pillar candles.",
    },
    {
      id: "GAL-26",
      title: "Ranunculus & Brass Urn Study",
      category: "Decor",
      aspect: "tall",
      image: "/static/images/gallery-decor-vessel.jpg",
      description: "Sculptural stoneware and brushed brass vessel dressed with dusty rose ranunculus, dahlias, and jasmine.",
    },
    {
      id: "GAL-27",
      title: "Glasshouse Executive Forum",
      category: "Corporate",
      aspect: "portrait",
      image: "/static/images/event-business.jpg",
      description: "Natural-light conservatory panel salon staged for founder dialogues and institutional leadership forums.",
    },
    {
      id: "GAL-28",
      title: "Heritage Archway Oud Soirée",
      category: "Private Celebrations",
      aspect: "portrait",
      image: "/static/images/event-culture.jpg",
      description: "Historic stone courtyard illuminated by woven rugs, amber lamps, and live acoustic ensemble seating.",
    },
    {
      id: "GAL-29",
      title: "Fluted Travertine Scent Bar",
      category: "Product Launches",
      aspect: "tall",
      image: "/static/images/gallery-launch-pedestal.jpg",
      description: "Fluted travertine showcase plinth styled with dried botanicals and museum track lighting for fragrance previews.",
    },
    {
      id: "GAL-30",
      title: "Deckle-Edge & Silk Vignette",
      category: "Event Styling",
      aspect: "tall",
      image: "/static/images/gallery-styling-flatlay.jpg",
      description: "Oatmeal linen, dusty rose silk ribbon, handmade menu typography, and beeswax taper flat-lay detailing.",
    },
    {
      id: "GAL-31",
      title: "String Quartet Terrace Evening",
      category: "Weddings",
      aspect: "compact",
      image: "/static/images/event-jazz.jpg",
      description: "Ivy-clad brick courtyard reception with warm string lights, chamber ensemble, and candlelit cocktail tables.",
    },
    {
      id: "GAL-32",
      title: "Brutalist Light Sculpture Rig",
      category: "Decor",
      aspect: "compact",
      image: "/static/images/event-art.jpg",
      description: "Suspended linear neon and warm tungsten sculpture transforming a raw concrete gallery hall.",
    },
    {
      id: "GAL-33",
      title: "Grand Atrium Red-Carpet Gala",
      category: "Corporate",
      aspect: "compact",
      image: "/static/images/event-cinema.jpg",
      description: "Double-height limestone atrium styled with warm architectural uplighting for black-tie VIP arrivals.",
    },
    {
      id: "GAL-34",
      title: "Golden Hour Long-Table Feast",
      category: "Private Celebrations",
      aspect: "compact",
      image: "/static/images/event-lifestyle.jpg",
      description: "Al fresco oak banquet tables framed by olive trees, linen runners, and panoramic dusk views.",
    },
    {
      id: "GAL-35",
      title: "Architectural Timber Pavilion",
      category: "Product Launches",
      aspect: "compact",
      image: "/static/images/blog-pavilion.jpg",
      description: "Daylight timber exhibition pavilion hosting sculptural product installations and VIP brand walk-throughs.",
    },
    {
      id: "GAL-36",
      title: "Moodboard & Textile Curation",
      category: "Event Styling",
      aspect: "compact",
      image: "/static/images/about-studio.jpg",
      description: "Lead creative directors reviewing velvet swatches, architectural floorplans, and floral palette boards.",
    },
  ];

  const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{2,80}$/;
  const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const PHONE_REGEX = /^\+?\d{10,15}$/;
  const LOCATION_REGEX = /^[A-Za-z0-9\s,.'-]{2,120}$/;

  const MONTH_NAMES_MAP = {
    jan: 0,
    january: 0,
    feb: 1,
    february: 1,
    mar: 2,
    march: 2,
    apr: 3,
    april: 3,
    may: 4,
    jun: 5,
    june: 5,
    jul: 6,
    july: 6,
    aug: 7,
    august: 7,
    sep: 8,
    sept: 8,
    september: 8,
    oct: 9,
    october: 9,
    nov: 10,
    november: 10,
    dec: 11,
    december: 11,
  };

  const MONTH_DISPLAY_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  function getTodayIsoDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function getMaxFutureIsoDate(yearsAhead) {
    const now = new Date();
    const y = now.getFullYear() + (yearsAhead || 5);
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function hasGibberishOrRepeat(raw) {
    const val = (raw || "").trim();
    if (!val) return false;
    // Reject 4+ identical consecutive letters (e.g. "aaaa", "xxxx")
    if (/([A-Za-zÀ-ÖØ-öø-ÿ])\1{3,}/.test(val)) return true;
    // Reject words with 6+ consecutive consonants and zero vowels (including y)
    const tokens = val.split(/\s+/);
    for (let i = 0; i < tokens.length; i += 1) {
      const lettersOnly = tokens[i].replace(/[^A-Za-z]/g, "");
      if (lettersOnly.length >= 6 && /[bcdfghjklmnpqrstvwxz]{6,}/i.test(lettersOnly)) {
        return true;
      }
    }
    return false;
  }

  function validateNameValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please enter your full name.";
    if (/\d/.test(val)) return "Numbers are not allowed in the name field. Please use letters only.";
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    if (!NAME_REGEX.test(val) || letterCount < 2) {
      return "Please enter a valid name using letters only (at least 2 letters).";
    }
    if (hasGibberishOrRepeat(val)) {
      return "Please enter a real full name (e.g., Ayesha Khan).";
    }
    return "";
  }

  function validateEmailValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please enter your email address.";
    if (/\s/.test(val) || val.indexOf("..") !== -1) {
      return "Please enter a valid email address without spaces or consecutive dots.";
    }
    if (!EMAIL_REGEX.test(val)) return "Please enter a valid email address (e.g., name@example.com).";
    const parts = val.split("@");
    if (parts[0].length > 64 || parts[1].startsWith(".") || parts[1].startsWith("-")) {
      return "Please enter a valid email address (e.g., name@example.com).";
    }
    return "";
  }

  function normalizePhoneValue(raw) {
    return (raw || "").trim().replace(/[\s().-]+/g, "");
  }

  function validatePhoneValue(raw) {
    const val = normalizePhoneValue(raw);
    if (!val) return "Please enter a valid phone number.";
    if (!/^\+?\d+$/.test(val)) {
      return "Phone number must contain numeric digits only (e.g., 03001234567).";
    }
    if (!PHONE_REGEX.test(val)) {
      const digitCount = val.replace(/\D/g, "").length;
      return "Phone number must be 10 to 15 digits (currently " + digitCount + " digits).";
    }
    const digitsOnly = val.replace(/\D/g, "");
    if (/^(\d)\1+$/.test(digitsOnly)) {
      return "Please enter a valid active phone number (repeated identical digits are not allowed).";
    }
    if (val.startsWith("03") && digitsOnly.length !== 11) {
      return "Pakistani mobile numbers starting with 03 must be 11 digits (e.g., 03001234567).";
    }
    if (val.startsWith("+92") && (digitsOnly.length < 11 || digitsOnly.length > 12)) {
      return "Numbers starting with +92 must be 11 to 12 digits (e.g., +923001234567).";
    }
    return "";
  }

  function validateEventDateValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please pick a preferred event date.";
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val);
    if (!match) return "Please enter a valid event date.";
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
      return "Please select a valid calendar date.";
    }
    if (val < getTodayIsoDate()) {
      return "Please choose today or a future event date.";
    }
    if (val > getMaxFutureIsoDate(5)) {
      return "Please select an event date within the next 5 years.";
    }
    return "";
  }

  function validateLocationValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please enter your city or venue location.";
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    if (!LOCATION_REGEX.test(val) || letterCount < 2) {
      return "Please enter a valid city or venue location (letters required).";
    }
    if (hasGibberishOrRepeat(val)) {
      return "Please enter a valid city or venue name (e.g., Lahore, Karachi, Islamabad).";
    }
    return "";
  }

  function validateCustomBudgetValue(raw) {
    const val = (raw || "").trim();
    if (!val || val.length < 3) return "Please specify your custom budget estimate (e.g., PKR 4,500,000).";
    if (!/[1-9]/.test(val)) return "Please include a numeric budget amount greater than zero.";
    if (hasGibberishOrRepeat(val)) return "Please enter a clear budget figure (e.g., PKR 4,500,000).";
    return "";
  }

  function validateThemeValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "";
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    if (val.length < 3 || letterCount < 2) {
      return "Event theme must be at least 3 characters using real words.";
    }
    if (hasGibberishOrRepeat(val)) {
      return "Please enter a meaningful theme or style (e.g., Ivory Candlelight, Garden Mehndi).";
    }
    return "";
  }

  function validateAdditionalDetailsValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "";
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    const words = val.split(/\s+/).filter(Boolean);
    if (val.length < 10 || words.length < 2 || letterCount < 4) {
      return "If adding notes, please write at least 2 words (10+ characters) describing your event.";
    }
    if (val.length > 2500) {
      return "Additional details must be 2,500 characters or fewer.";
    }
    if (hasGibberishOrRepeat(val)) {
      return "Please write clear event notes without random characters.";
    }
    return "";
  }

  function validateTentativeDateValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "";

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const maxYear = now.getFullYear() + 5;

    function checkExactDate(day, monthIdx, year) {
      if (year < now.getFullYear() || year > maxYear) {
        return "Please enter a year between " + now.getFullYear() + " and " + maxYear + ".";
      }
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      if (day < 1 || day > daysInMonth) {
        return (
          MONTH_DISPLAY_NAMES[monthIdx] +
          " " +
          year +
          " only has " +
          daysInMonth +
          " days. Please enter a valid calendar date."
        );
      }
      const candidate = new Date(year, monthIdx, day);
      if (candidate < todayStart) {
        return "Please choose today or a future date.";
      }
      return "";
    }

    // 1. ISO format YYYY-MM-DD
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(val);
    if (m) {
      const y = Number(m[1]);
      const mo = Number(m[2]) - 1;
      const d = Number(m[3]);
      if (mo < 0 || mo > 11) return "Month must be between 01 and 12.";
      return checkExactDate(d, mo, y);
    }

    // 2. DD/MM/YYYY or DD-MM-YYYY
    m = /^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/.exec(val);
    if (m) {
      const d = Number(m[1]);
      const mo = Number(m[2]) - 1;
      const y = Number(m[3]);
      if (mo < 0 || mo > 11) return "Month must be between 01 and 12.";
      return checkExactDate(d, mo, y);
    }

    // 3. "DD Month YYYY" (e.g., "34 november 2026" or "15 Nov 2026")
    m = /^(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})$/.exec(val);
    if (m) {
      const d = Number(m[1]);
      const monthKey = m[2].toLowerCase();
      const y = Number(m[3]);
      if (!Object.prototype.hasOwnProperty.call(MONTH_NAMES_MAP, monthKey)) {
        return "Please enter a valid month name (e.g., 15 November 2026).";
      }
      return checkExactDate(d, MONTH_NAMES_MAP[monthKey], y);
    }

    // 4. "Month DD, YYYY" or "Month DD YYYY"
    m = /^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/.exec(val);
    if (m) {
      const monthKey = m[1].toLowerCase();
      const d = Number(m[2]);
      const y = Number(m[3]);
      if (!Object.prototype.hasOwnProperty.call(MONTH_NAMES_MAP, monthKey)) {
        return "Please enter a valid month name (e.g., November 15, 2026).";
      }
      return checkExactDate(d, MONTH_NAMES_MAP[monthKey], y);
    }

    // 5. "Month YYYY" (e.g., "November 2026")
    m = /^([A-Za-z]+)\s+(\d{4})$/.exec(val);
    if (m) {
      const monthKey = m[1].toLowerCase();
      const y = Number(m[2]);
      if (!Object.prototype.hasOwnProperty.call(MONTH_NAMES_MAP, monthKey)) {
        return "Please enter a valid month name (e.g., November 2026).";
      }
      const mo = MONTH_NAMES_MAP[monthKey];
      if (y < now.getFullYear() || y > maxYear) {
        return "Please enter a year between " + now.getFullYear() + " and " + maxYear + ".";
      }
      if (y === now.getFullYear() && mo < now.getMonth()) {
        return "That month has already passed. Please choose the current or a future month.";
      }
      return "";
    }

    return "Please enter a valid month & year (e.g., November 2026) or date (e.g., 15 Nov 2026).";
  }

  function validateConsultationMessageValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please share a few details about your event.";
    const words = val.split(/\s+/).filter(Boolean);
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    if (val.length < 10 || words.length < 2 || letterCount < 4) {
      return "Please write at least 2 words (10+ characters) describing your event.";
    }
    if (val.length > 2000) {
      return "Event notes must be 2,000 characters or fewer.";
    }
    if (hasGibberishOrRepeat(val)) {
      return "Please share real details about your event (avoid random characters).";
    }
    return "";
  }

  function setFieldValidation($input, $errorEl, errorMsg) {
    if (errorMsg) {
      $input.removeClass("is-valid").addClass("is-invalid");
      if ($errorEl && $errorEl.length) $errorEl.text(errorMsg);
      return false;
    }
    $input.removeClass("is-invalid").addClass("is-valid");
    if ($errorEl && $errorEl.length) $errorEl.text("");
    return true;
  }

  function setOptionalFieldValidation($input, $errorEl, errorMsg) {
    const hasValue = ($input.val() || "").trim().length > 0;
    if (errorMsg) {
      $input.removeClass("is-valid").addClass("is-invalid");
      if ($errorEl && $errorEl.length) $errorEl.text(errorMsg);
      return false;
    }
    $input.removeClass("is-invalid");
    $input.toggleClass("is-valid", hasValue);
    if ($errorEl && $errorEl.length) $errorEl.text("");
    return true;
  }

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeHttpUrl(rawUrl) {
    if (typeof rawUrl !== "string") return false;
    const trimmed = rawUrl.trim();
    if (!trimmed) return false;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch (_err) {
      return false;
    }
  }

  function renderFooterSocials() {
    const $container = $("#footerSocials");
    if (!$container.length) return;

    const validItems = SOCIAL_LINKS_CONFIG.filter(function (item) {
      return item && isSafeHttpUrl(item.url);
    });

    if (!validItems.length) {
      $container.addClass("d-none").empty();
      return;
    }

    const html = validItems
      .map(function (social) {
        const label = social.label || "Social Media";
        return (
          '<a href="' +
          escapeHtml(social.url.trim()) +
          '" target="_blank" rel="noopener noreferrer" aria-label="Follow EVENTORA on ' +
          escapeHtml(label) +
          ' (opens in a new tab)" title="' +
          escapeHtml(label) +
          '">' +
          '<i class="bi ' +
          escapeHtml(social.icon || "bi-globe") +
          '" aria-hidden="true"></i>' +
          "</a>"
        );
      })
      .join("");

    $container.removeClass("d-none").html(html);
  }

  function readLocalDemoList(storageKey) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const raw = window.localStorage.getItem(storageKey);
        if (!raw) return { ok: true, items: [] };
        const parsed = JSON.parse(raw);
        return { ok: true, items: Array.isArray(parsed) ? parsed : [] };
      }
    } catch (_err) {
      // Fallback gracefully to in-memory list when storage is restricted
    }
    return {
      ok: true,
      items: Array.isArray(state.memorySubmissions[storageKey]) ? state.memorySubmissions[storageKey] : [],
    };
  }

  function writeLocalDemoList(storageKey, items) {
    state.memorySubmissions[storageKey] = items;
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(storageKey, JSON.stringify(items));
      }
    } catch (_err) {
      // Keep in-memory fallback without interrupting form confirmation
    }
    return { ok: true };
  }

  function generateDemoRef(prefix) {
    const now = new Date();
    const ym = String(now.getFullYear()).slice(-2) + String(now.getMonth() + 1).padStart(2, "0");
    const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
    return prefix + "-" + ym + "-" + rand;
  }

  function getCollapsedHeaderHeight() {
    const cssVal = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-height"), 10);
    return Number.isFinite(cssVal) && cssVal > 0 ? cssVal : 74;
  }

  function syncMenuToggleState(isOpen) {
    const $toggler = $(".studio-toggler");
    $toggler.toggleClass("is-open", Boolean(isOpen));
    $toggler.attr("aria-expanded", isOpen ? "true" : "false");
    $toggler.attr("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  function closeMobileNavIfOpen() {
    const collapseEl = document.getElementById("mainNavCollapse");
    if (!collapseEl) return false;
    const isExpanded = collapseEl.classList.contains("show") || $(".studio-toggler").attr("aria-expanded") === "true";
    if (isExpanded && window.bootstrap && bootstrap.Collapse) {
      bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
      syncMenuToggleState(false);
      return true;
    }
    return false;
  }

  function scrollToSection(selector) {
    const $target = $(selector);
    if (!$target.length) return;

    const wasOpen = closeMobileNavIfOpen();
    const performScroll = function () {
      const headerHeight = getCollapsedHeaderHeight();
      const topPos = Math.max(0, Math.round($target.offset().top - headerHeight + 2));
      try {
        window.scrollTo({ top: topPos, behavior: "smooth" });
      } catch (_err) {
        window.scrollTo(0, topPos);
      }
    };

    if (wasOpen) {
      setTimeout(performScroll, 140);
    } else {
      performScroll();
    }
  }

  /* --------------------------------------------------------------------------
     Navigation & Header Behavior
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const collapseEl = document.getElementById("mainNavCollapse");
    if (collapseEl) {
      collapseEl.addEventListener("show.bs.collapse", function () {
        syncMenuToggleState(true);
      });
      collapseEl.addEventListener("shown.bs.collapse", function () {
        syncMenuToggleState(true);
      });
      collapseEl.addEventListener("hide.bs.collapse", function () {
        syncMenuToggleState(false);
      });
      collapseEl.addEventListener("hidden.bs.collapse", function () {
        syncMenuToggleState(false);
      });
    }

    $(document).on("click", function (e) {
      const $header = $("#siteHeader");
      if (!$header.length) return;
      if (collapseEl && collapseEl.classList.contains("show") && !$(e.target).closest("#siteHeader").length) {
        closeMobileNavIfOpen();
      }
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape" && collapseEl && collapseEl.classList.contains("show")) {
        closeMobileNavIfOpen();
        $(".studio-toggler").trigger("focus");
      }
    });

    $(window).on("scroll", function () {
      $("#siteHeader").toggleClass("scrolled", $(window).scrollTop() > 24);
      highlightActiveNav();
    });

    $("#mainNavCollapse .nav-link, .nav-cta-wrap a, .hero-actions a, .scroll-cue, .footer-links-col a[href^='#'], #contact a[href^='#'], #faq a[href^='#']").on(
      "click",
      function (e) {
        const href = $(this).attr("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          scrollToSection(href);
        }
      }
    );

    $("#backToTopBtn").on("click", function () {
      try {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } catch (_err) {
        window.scrollTo(0, 0);
      }
    });

    highlightActiveNav();
  }

  function highlightActiveNav() {
    const scrollPos = $(window).scrollTop() + getCollapsedHeaderHeight() + 64;
    const sections = ["hero", "services", "portfolio", "process", "packages", "about", "contact"];
    let current = "hero";

    sections.forEach(function (id) {
      const $sec = $("#" + id);
      if ($sec.length && scrollPos >= $sec.offset().top) {
        current = id;
      }
    });

    $("#mainNavCollapse .nav-link").removeClass("active");
    $('#mainNavCollapse .nav-link[href="#' + current + '"]').addClass("active");
  }

  /* --------------------------------------------------------------------------
     Load & Render Services
     -------------------------------------------------------------------------- */
  function loadServices() {
    $.getJSON("/api/services")
      .done(function (res) {
        if (res && res.success && Array.isArray(res.services)) {
          state.services = res.services;
          renderServices();
        }
      })
      .fail(function () {
        $.getJSON("/static/data/services.json")
          .done(function (data) {
            if (Array.isArray(data)) {
              state.services = data;
              renderServices();
            }
          })
          .fail(function () {
            $("#servicesEditorialList").html('<p class="text-danger">Unable to load studio services right now.</p>');
          });
      });
  }

  function renderServices() {
    const html = state.services
      .map(function (srv, idx) {
        const reversedClass = idx % 2 === 1 ? " is-reversed" : "";
        const includedHtml = (srv.included || [])
          .map(function (item) {
            return "<span>" + escapeHtml(item) + "</span>";
          })
          .join('<span class="dot-sep" aria-hidden="true">&middot;</span>');

        return (
          '<article class="service-editorial-row' +
          reversedClass +
          '">' +
          '<div class="service-media">' +
          '<img src="' +
          escapeHtml(srv.image) +
          '" alt="' +
          escapeHtml(srv.title) +
          '" referrerpolicy="no-referrer" loading="lazy" />' +
          "</div>" +
          '<div class="service-copy">' +
          '<span class="service-numeral">Discipline ' +
          escapeHtml(srv.number || "0" + (idx + 1)) +
          "</span>" +
          '<h3 class="service-title">' +
          escapeHtml(srv.title) +
          "</h3>" +
          '<p class="service-tagline">' +
          escapeHtml(srv.tagline) +
          "</p>" +
          '<p class="service-desc">' +
          escapeHtml(srv.description) +
          "</p>" +
          '<div class="service-included-label">Scope Includes</div>' +
          '<p class="service-included-line">' +
          includedHtml +
          "</p>" +
          '<button type="button" class="btn-studio-outline request-service-btn" data-event-type="' +
          escapeHtml(srv.inquiryType || "Other") +
          '" data-service-name="' +
          escapeHtml(srv.title) +
          '">' +
          'Request Service <i class="bi bi-arrow-right" aria-hidden="true"></i>' +
          "</button>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    $("#servicesEditorialList").html(html);
  }

  /* --------------------------------------------------------------------------
     Load & Render Portfolio Projects + Modal
     -------------------------------------------------------------------------- */
  function loadProjects(category) {
    const reqId = ++state.projectRequestSeq;
    const query = category && category !== "All" ? "?category=" + encodeURIComponent(category) : "";
    $.getJSON("/api/projects" + query)
      .done(function (res) {
        if (reqId !== state.projectRequestSeq) return;
        if (res && res.success && Array.isArray(res.projects)) {
          state.projects = res.projects;
          renderProjects();
        }
      })
      .fail(function () {
        $.getJSON("/static/data/projects.json")
          .done(function (data) {
            if (reqId !== state.projectRequestSeq) return;
            if (Array.isArray(data)) {
              const target = (category || "All").trim().toLowerCase();
              state.projects =
                target === "all"
                  ? data
                  : data.filter(function (prj) {
                      return String(prj.category || "").trim().toLowerCase() === target;
                    });
              renderProjects();
            }
          })
          .fail(function () {
            if (reqId !== state.projectRequestSeq) return;
            $("#portfolioShowcase").html('<p class="text-danger">Unable to load portfolio projects right now.</p>');
          });
      });
  }

  function renderProjects() {
    if (!state.projects.length) {
      $("#portfolioShowcase").html('<p class="section-intro-copy">No projects match this category yet.</p>');
      return;
    }

    const html = state.projects
      .map(function (prj, idx) {
        const wideClass = idx === 0 && state.projects.length > 2 ? " is-wide" : "";
        return (
          '<article class="portfolio-feature-card' +
          wideClass +
          '">' +
          '<div class="portfolio-card-media">' +
          '<img src="' +
          escapeHtml(prj.image) +
          '" alt="' +
          escapeHtml(prj.title) +
          '" referrerpolicy="no-referrer" loading="lazy" />' +
          "</div>" +
          '<div class="portfolio-card-body">' +
          "<div>" +
          '<div class="portfolio-meta-line">' +
          escapeHtml(prj.category) +
          " &middot; " +
          escapeHtml(prj.eventType) +
          "</div>" +
          '<h3 class="portfolio-title">' +
          escapeHtml(prj.title) +
          "</h3>" +
          '<p class="portfolio-location"><i class="bi bi-geo-alt" aria-hidden="true"></i> ' +
          escapeHtml(prj.location) +
          "</p>" +
          '<p class="portfolio-concept">' +
          escapeHtml(prj.concept) +
          "</p>" +
          "</div>" +
          '<div class="portfolio-card-footer">' +
          '<span class="small text-muted">Demo Portfolio Project</span>' +
          '<button type="button" class="btn-studio-outline view-project-btn" data-project-id="' +
          escapeHtml(prj.id) +
          '">View Project</button>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    $("#portfolioShowcase").html(html);
  }

  function openProjectModal(projectId) {
    const project = state.projects.find(function (item) {
      return item.id === projectId;
    });
    if (!project) return;

    $("#projectModalCategory").text((project.category || "Portfolio") + " · " + (project.eventType || ""));
    $("#projectModalTitle").text(project.title || "Project Details");

    const bodyHtml =
      '<div class="project-modal-photo">' +
      '<img src="' +
      escapeHtml(project.image) +
      '" alt="' +
      escapeHtml(project.title) +
      '" referrerpolicy="no-referrer" />' +
      "</div>" +
      '<p class="mb-2"><strong>Venue &amp; Location:</strong> ' +
      escapeHtml(project.location) +
      "</p>" +
      '<p class="mb-0">' +
      escapeHtml(project.description || project.concept) +
      "</p>" +
      '<div class="project-detail-specs">' +
      '<div class="project-detail-spec"><strong>Design Inspiration</strong><p>' +
      escapeHtml(project.designInspiration) +
      "</p></div>" +
      '<div class="project-detail-spec"><strong>Decor &amp; Florals</strong><p>' +
      escapeHtml(project.decor) +
      "</p></div>" +
      '<div class="project-detail-spec"><strong>Lighting Atmosphere</strong><p>' +
      escapeHtml(project.lighting) +
      "</p></div>" +
      '<div class="project-detail-spec"><strong>Event Coordination</strong><p>' +
      escapeHtml(project.coordination) +
      "</p></div>" +
      "</div>";

    $("#projectModalBody").html(bodyHtml);
    $("#modalPlanSimilarBtn")
      .data("eventType", mapCategoryToEventType(project.category, project.eventType))
      .data("theme", project.title + " — " + project.concept);

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("projectDetailModal"));
    modal.show();
  }

  function mapCategoryToEventType(category, eventType) {
    const combined = ((category || "") + " " + (eventType || "")).toLowerCase();
    if (combined.indexOf("mehndi") !== -1) return "Mehndi / Baraat / Walima";
    if (combined.indexOf("engagement") !== -1) return "Engagement";
    if (combined.indexOf("wedding") !== -1) return "Wedding";
    if (combined.indexOf("corporate") !== -1 || combined.indexOf("conference") !== -1) return "Corporate Event";
    if (combined.indexOf("launch") !== -1 || combined.indexOf("brand") !== -1) return "Product Launch";
    if (combined.indexOf("exhibition") !== -1) return "Exhibition";
    if (combined.indexOf("birthday") !== -1) return "Birthday";
    if (combined.indexOf("private") !== -1) return "Private Party";
    return "Other";
  }

  /* --------------------------------------------------------------------------
     Interactive Event Planning Process
     -------------------------------------------------------------------------- */
  function renderProcessSteps() {
    const navHtml = PROCESS_STEPS.map(function (step, idx) {
      const activeClass = idx === state.activeProcessIndex ? " active" : "";
      return (
        '<button type="button" class="process-step-btn' +
        activeClass +
        '" data-process-idx="' +
        idx +
        '" role="tab" aria-selected="' +
        (idx === state.activeProcessIndex ? "true" : "false") +
        '">' +
        '<span class="process-step-left">' +
        '<span class="process-step-num">' +
        escapeHtml(step.num) +
        "</span>" +
        '<span class="process-step-name">' +
        escapeHtml(step.title) +
        "</span>" +
        "</span>" +
        '<i class="bi bi-arrow-right" aria-hidden="true"></i>' +
        "</button>"
      );
    }).join("");

    $("#processStepsNav").html(navHtml);

    const current = PROCESS_STEPS[state.activeProcessIndex] || PROCESS_STEPS[0];
    const deliverablesHtml = current.deliverables
      .map(function (item) {
        return (
          '<div class="deliverable-item">' +
          '<i class="bi bi-check2-circle" aria-hidden="true"></i>' +
          "<span>" +
          escapeHtml(item) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    $("#processDetailStage").html(
      '<span class="process-stage-phase">' +
        escapeHtml(current.phase) +
        "</span>" +
        '<h3 class="process-stage-title">' +
        escapeHtml(current.num + ". " + current.title) +
        "</h3>" +
        '<p class="process-stage-desc">' +
        escapeHtml(current.summary) +
        "</p>" +
        '<div class="process-deliverables-grid">' +
        deliverablesHtml +
        "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     Interactive Concept & Moodboard Section
     -------------------------------------------------------------------------- */
  function renderMoodboards() {
    const tabsHtml = MOODBOARDS.map(function (mb) {
      const activeClass = mb.key === state.activeMoodboardKey ? " active" : "";
      return (
        '<button type="button" class="filter-tab moodboard-tab' +
        activeClass +
        '" data-mood-key="' +
        escapeHtml(mb.key) +
        '">' +
        escapeHtml(mb.label) +
        "</button>"
      );
    }).join("");

    $("#moodboardTabs").html(tabsHtml);

    const current =
      MOODBOARDS.find(function (m) {
        return m.key === state.activeMoodboardKey;
      }) || MOODBOARDS[0];

    const swatchesHtml = current.swatches
      .map(function (sw) {
        return (
          '<div class="swatch-chip">' +
          '<span class="swatch-dot" style="background-color:' +
          escapeHtml(sw.hex) +
          '"></span>' +
          "<span>" +
          escapeHtml(sw.name) +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    $("#moodboardCanvas").html(
      '<div class="moodboard-photo-pane">' +
        '<img src="' +
        escapeHtml(current.image) +
        '" alt="' +
        escapeHtml(current.title) +
        '" referrerpolicy="no-referrer" />' +
        "</div>" +
        '<div class="moodboard-spec-pane">' +
        "<div>" +
        '<p class="editorial-kicker">' +
        escapeHtml(current.label) +
        " Direction</p>" +
        '<h3 class="moodboard-title">' +
        escapeHtml(current.title) +
        "</h3>" +
        '<p class="moodboard-summary">' +
        escapeHtml(current.summary) +
        "</p>" +
        '<div class="palette-swatches-row">' +
        swatchesHtml +
        "</div>" +
        '<div class="moodboard-specs-list">' +
        '<div class="mood-spec"><strong>Floral Direction</strong><span>' +
        escapeHtml(current.floral) +
        "</span></div>" +
        '<div class="mood-spec"><strong>Lighting Mood</strong><span>' +
        escapeHtml(current.lighting) +
        "</span></div>" +
        '<div class="mood-spec"><strong>Venue Architecture</strong><span>' +
        escapeHtml(current.venueStyle) +
        "</span></div>" +
        '<div class="mood-spec"><strong>Table Styling</strong><span>' +
        escapeHtml(current.tableStyling) +
        "</span></div>" +
        "</div>" +
        "</div>" +
        '<div><button type="button" class="btn-studio-primary use-moodboard-btn" data-event-type="' +
        escapeHtml(current.eventType) +
        '" data-theme="' +
        escapeHtml(current.title) +
        '">Use This Concept in Inquiry</button></div>' +
        "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     Packages
     -------------------------------------------------------------------------- */
  function loadPackages() {
    $.getJSON("/api/packages")
      .done(function (res) {
        if (res && res.success && Array.isArray(res.packages)) {
          state.packages = res.packages;
          renderPackages();
        }
      })
      .fail(function () {
        $.getJSON("/static/data/packages.json")
          .done(function (data) {
            if (Array.isArray(data)) {
              state.packages = data;
              renderPackages();
            }
          })
          .fail(function () {
            $("#packagesEditorialWrap").html('<p class="text-danger">Unable to load event packages right now.</p>');
          });
      });
  }

  function renderPackages() {
    const html = state.packages
      .map(function (pkg) {
        const featuredClass = pkg.featured ? " is-featured" : "";
        const btnClass = pkg.featured ? "btn-studio-light" : "btn-studio-outline";
        const featuresHtml = (pkg.features || [])
          .map(function (feat) {
            return '<li><i class="bi bi-check2" aria-hidden="true"></i><span>' + escapeHtml(feat) + "</span></li>";
          })
          .join("");

        return (
          '<article class="package-editorial-card' +
          featuredClass +
          '">' +
          "<div>" +
          '<span class="package-tier-num">Tier ' +
          escapeHtml(pkg.tier) +
          "</span>" +
          '<h3 class="package-name">' +
          escapeHtml(pkg.name) +
          "</h3>" +
          '<p class="package-audience">' +
          escapeHtml(pkg.audience) +
          "</p>" +
          '<p class="package-desc">' +
          escapeHtml(pkg.description) +
          "</p>" +
          '<ul class="package-features">' +
          featuresHtml +
          "</ul>" +
          "</div>" +
          '<button type="button" class="' +
          btnClass +
          ' select-package-btn" data-package-name="' +
          escapeHtml(pkg.name) +
          '">' +
          escapeHtml(pkg.ctaLabel || "Request a Custom Quote") +
          "</button>" +
          "</article>"
        );
      })
      .join("");

    $("#packagesEditorialWrap").html(html);
  }

  /* --------------------------------------------------------------------------
     Multi-Step Event Inquiry & Quotation Builder
     -------------------------------------------------------------------------- */
  function clearInquiryTimers() {
    if (state.timers.inquiryReset) {
      clearTimeout(state.timers.inquiryReset);
      state.timers.inquiryReset = null;
    }
    if (state.timers.inquiryCountdown) {
      clearInterval(state.timers.inquiryCountdown);
      state.timers.inquiryCountdown = null;
    }
  }

  function resetAndShowInquiryForm() {
    clearInquiryTimers();
    $("#inquiryConfirmationPanel").addClass("d-none").empty();
    $("#eventInquiryForm")[0].reset();
    $("#customBudgetWrap").addClass("d-none");
    clearInquiryErrors();
    $("#eventInquiryForm").removeClass("d-none");
    goToWizardStep(1);
  }

  function prefillInquiryWizard(options) {
    clearInquiryTimers();
    $("#inquiryConfirmationPanel").addClass("d-none").empty();
    $("#eventInquiryForm").removeClass("d-none");

    if (options.eventType) {
      $("#inqEventType").val(options.eventType);
    }
    if (options.packageName) {
      $("#inqPackage").val(options.packageName);
    }
    if (options.theme) {
      $("#inqTheme").val(options.theme);
    }
    if (options.serviceNote) {
      const existing = $("#inqDetails").val().trim();
      if (!existing) {
        $("#inqDetails").val("Interested in: " + options.serviceNote);
      }
    }

    goToWizardStep(1);
    scrollToSection("#inquiry");
  }

  function goToWizardStep(stepNum) {
    state.wizardStep = stepNum;

    $(".wizard-step").removeClass("active");
    $('.wizard-step[data-step="' + stepNum + '"]').addClass("active");

    $("#wizardProgressList .progress-step").each(function () {
      const s = Number($(this).data("step"));
      $(this).toggleClass("active", s === stepNum);
      $(this).toggleClass("completed", s < stepNum);
    });

    $("#wizardProgressFill").css("width", stepNum * 25 + "%");
    $("#wizardPrevBtn").toggleClass("d-none", stepNum === 1);
    $("#wizardNextBtn").toggleClass("d-none", stepNum === 4);
    $("#wizardSubmitBtn").toggleClass("d-none", stepNum !== 4);

    if (stepNum === 4) {
      updateInquiryReviewBox();
    }
  }

  function clearInquiryErrors() {
    $("#eventInquiryForm .field-error").text("");
    $("#eventInquiryForm .studio-input").removeClass("is-invalid is-valid");
    $("#inquiryFormFeedback").removeClass("is-error is-success").text("");
  }

  function clearStepErrors(stepNum) {
    const $step = $('.wizard-step[data-step="' + stepNum + '"]');
    $step.find(".field-error").text("");
    $step.find(".studio-input").removeClass("is-invalid is-valid");
    $("#inquiryFormFeedback").removeClass("is-error is-success").text("");
  }

  function validateWizardStep(stepNum) {
    clearStepErrors(stepNum);
    let valid = true;

    if (stepNum === 1) {
      if (!$("#inqEventType").val()) {
        setFieldValidation($("#inqEventType"), $('[data-error-for="eventType"]'), "Please select an event type.");
        valid = false;
      } else {
        setFieldValidation($("#inqEventType"), $('[data-error-for="eventType"]'), "");
      }

      const dateErr = validateEventDateValue($("#inqEventDate").val());
      if (!setFieldValidation($("#inqEventDate"), $('[data-error-for="eventDate"]'), dateErr)) {
        valid = false;
      }

      const locErr = validateLocationValue($("#inqLocation").val());
      if (!setFieldValidation($("#inqLocation"), $('[data-error-for="location"]'), locErr)) {
        valid = false;
      }

      if (!$("#inqGuests").val()) {
        setFieldValidation($("#inqGuests"), $('[data-error-for="guests"]'), "Please choose an estimated guest count.");
        valid = false;
      } else {
        setFieldValidation($("#inqGuests"), $('[data-error-for="guests"]'), "");
      }
    } else if (stepNum === 2) {
      if (!$("#inqPackage").val()) {
        setFieldValidation($("#inqPackage"), $('[data-error-for="preferredPackage"]'), "Please select a package tier.");
        valid = false;
      } else {
        setFieldValidation($("#inqPackage"), $('[data-error-for="preferredPackage"]'), "");
      }

      if (!$("#inqBudget").val()) {
        setFieldValidation($("#inqBudget"), $('[data-error-for="estimatedBudget"]'), "Please select an estimated budget.");
        valid = false;
      } else {
        setFieldValidation($("#inqBudget"), $('[data-error-for="estimatedBudget"]'), "");
      }

      if ($("#inqBudget").val() === "Custom Budget") {
        const customErr = validateCustomBudgetValue($("#inqCustomBudget").val());
        if (!setFieldValidation($("#inqCustomBudget"), $('[data-error-for="customBudget"]'), customErr)) {
          valid = false;
        }
      }

      const themeErr = validateThemeValue($("#inqTheme").val());
      if (!setOptionalFieldValidation($("#inqTheme"), $('[data-error-for="eventTheme"]'), themeErr)) {
        valid = false;
      }

      if (!$("#inqVenueStatus").val()) {
        setFieldValidation($("#inqVenueStatus"), $('[data-error-for="venueStatus"]'), "Please select your venue status.");
        valid = false;
      } else {
        setFieldValidation($("#inqVenueStatus"), $('[data-error-for="venueStatus"]'), "");
      }
    } else if (stepNum === 3) {
      const checkedCount = $('input[name="servicesRequired"]:checked').length;
      if (checkedCount === 0) {
        $('[data-error-for="servicesRequired"]').text("Please choose at least one service.");
        valid = false;
      }

      const detailsErr = validateAdditionalDetailsValue($("#inqDetails").val());
      if (!setOptionalFieldValidation($("#inqDetails"), $('[data-error-for="additionalDetails"]'), detailsErr)) {
        valid = false;
      }
    } else if (stepNum === 4) {
      const nameErr = validateNameValue($("#inqFullName").val());
      const emailErr = validateEmailValue($("#inqEmail").val());
      const phoneErr = validatePhoneValue($("#inqPhone").val());

      if (!setFieldValidation($("#inqFullName"), $('[data-error-for="fullName"]'), nameErr)) valid = false;
      if (!setFieldValidation($("#inqEmail"), $('[data-error-for="email"]'), emailErr)) valid = false;
      if (!setFieldValidation($("#inqPhone"), $('[data-error-for="phone"]'), phoneErr)) valid = false;
    }

    return valid;
  }

  function gatherInquiryPayload() {
    const servicesRequired = [];
    $('input[name="servicesRequired"]:checked').each(function () {
      servicesRequired.push($(this).val());
    });

    return {
      eventType: $("#inqEventType").val(),
      eventDate: $("#inqEventDate").val(),
      location: $("#inqLocation").val().trim(),
      guests: $("#inqGuests").val(),
      preferredPackage: $("#inqPackage").val(),
      estimatedBudget: $("#inqBudget").val(),
      customBudget: $("#inqCustomBudget").val().trim(),
      eventTheme: $("#inqTheme").val().trim(),
      venueStatus: $("#inqVenueStatus").val(),
      servicesRequired: servicesRequired,
      additionalDetails: $("#inqDetails").val().trim(),
      fullName: $("#inqFullName").val().trim(),
      email: $("#inqEmail").val().trim(),
      phone: normalizePhoneValue($("#inqPhone").val()),
    };
  }

  function updateInquiryReviewBox() {
    const data = gatherInquiryPayload();
    const budgetDisplay =
      data.estimatedBudget === "Custom Budget" ? data.customBudget || "Custom" : data.estimatedBudget;

    $("#inquiryReviewBox").html(
      '<div class="review-grid">' +
        "<div><strong>Occasion</strong><span>" +
        escapeHtml(data.eventType || "—") +
        "</span></div>" +
        "<div><strong>Date &amp; Location</strong><span>" +
        escapeHtml((data.eventDate || "TBD") + " · " + (data.location || "TBD")) +
        "</span></div>" +
        "<div><strong>Guest Scale</strong><span>" +
        escapeHtml(data.guests || "—") +
        "</span></div>" +
        "<div><strong>Package &amp; Budget</strong><span>" +
        escapeHtml(data.preferredPackage + " · " + budgetDisplay) +
        "</span></div>" +
        "<div><strong>Theme / Direction</strong><span>" +
        escapeHtml(data.eventTheme || "Tailored studio proposal") +
        "</span></div>" +
        "<div><strong>Selected Services</strong><span>" +
        escapeHtml(data.servicesRequired.join(", ") || "—") +
        "</span></div>" +
        "</div>"
    );
  }

  function initInquiryWizard() {
    $("#inqEventDate").attr("min", getTodayIsoDate()).attr("max", getMaxFutureIsoDate(5));

    // Step 1 live validation
    $("#inqEventType").on("change blur", function () {
      const err = $(this).val() ? "" : "Please select an event type.";
      setFieldValidation($(this), $('[data-error-for="eventType"]'), err);
    });
    $("#inqEventDate").on("change blur", function () {
      setFieldValidation($(this), $('[data-error-for="eventDate"]'), validateEventDateValue($(this).val()));
    });
    $("#inqLocation").on("input blur", function () {
      setFieldValidation($(this), $('[data-error-for="location"]'), validateLocationValue($(this).val()));
    });
    $("#inqGuests").on("change blur", function () {
      const err = $(this).val() ? "" : "Please choose an estimated guest count.";
      setFieldValidation($(this), $('[data-error-for="guests"]'), err);
    });

    // Step 2 live validation
    $("#inqBudget").on("change", function () {
      const isCustom = $(this).val() === "Custom Budget";
      $("#customBudgetWrap").toggleClass("d-none", !isCustom);
      if (!isCustom) {
        $("#inqCustomBudget").removeClass("is-invalid is-valid");
        $('[data-error-for="customBudget"]').text("");
      }
    });
    $("#inqCustomBudget").on("input blur", function () {
      if ($("#inqBudget").val() === "Custom Budget") {
        setFieldValidation($(this), $('[data-error-for="customBudget"]'), validateCustomBudgetValue($(this).val()));
      }
    });
    $("#inqTheme").on("input blur", function () {
      setOptionalFieldValidation($(this), $('[data-error-for="eventTheme"]'), validateThemeValue($(this).val()));
    });

    // Step 3 live validation
    $('input[name="servicesRequired"]').on("change", function () {
      const count = $('input[name="servicesRequired"]:checked').length;
      $('[data-error-for="servicesRequired"]').text(count === 0 ? "Please choose at least one service." : "");
    });
    $("#inqDetails").on("input blur", function () {
      setOptionalFieldValidation($(this), $('[data-error-for="additionalDetails"]'), validateAdditionalDetailsValue($(this).val()));
    });

    // Step 4 live validation
    $("#inqFullName").on("input blur", function () {
      setFieldValidation($(this), $('[data-error-for="fullName"]'), validateNameValue($(this).val()));
    });
    $("#inqEmail").on("blur", function () {
      setFieldValidation($(this), $('[data-error-for="email"]'), validateEmailValue($(this).val()));
    });
    $("#inqPhone").on("input blur", function () {
      setFieldValidation($(this), $('[data-error-for="phone"]'), validatePhoneValue($(this).val()));
    });

    $("#wizardProgressList").on("click", ".progress-step", function () {
      if (!$("#inquiryConfirmationPanel").hasClass("d-none")) return;
      const targetStep = Number($(this).data("step"));
      if (targetStep && targetStep < state.wizardStep) {
        clearStepErrors(state.wizardStep);
        goToWizardStep(targetStep);
      }
    });

    $("#wizardNextBtn").on("click", function () {
      if (validateWizardStep(state.wizardStep)) {
        goToWizardStep(Math.min(4, state.wizardStep + 1));
      }
    });

    $("#wizardPrevBtn").on("click", function () {
      clearStepErrors(state.wizardStep);
      goToWizardStep(Math.max(1, state.wizardStep - 1));
    });

    $("#eventInquiryForm").on("submit", function (e) {
      e.preventDefault();
      if (state.isSubmittingInquiry) return;

      // Validate every step without wiping out errors from earlier steps
      const invalidSteps = [];
      for (let s = 1; s <= 4; s += 1) {
        if (!validateWizardStep(s)) {
          invalidSteps.push(s);
        }
      }
      if (invalidSteps.length > 0) {
        const earliest = invalidSteps[0];
        if (earliest !== state.wizardStep) {
          goToWizardStep(earliest);
        }
        $("#inquiryFormFeedback")
          .addClass("is-error")
          .text("Please review and fix the highlighted fields in Step " + earliest + ".");
        return;
      }

      const payload = gatherInquiryPayload();
      const finalBudget =
        payload.estimatedBudget === "Custom Budget"
          ? payload.customBudget || "Custom Budget"
          : payload.estimatedBudget || "To be discussed";

      state.isSubmittingInquiry = true;
      const $btn = $("#wizardSubmitBtn");
      $btn.prop("disabled", true).text("Submitting Inquiry...");
      $("#inquiryFormFeedback").removeClass("is-error is-success").text("");

      setTimeout(function () {
        const existingRes = readLocalDemoList(DEMO_STORAGE_KEYS.inquiries);

        const isDuplicate = existingRes.items.some(function (item) {
          return (
            item &&
            String(item.email || "").toLowerCase() === payload.email.toLowerCase() &&
            String(item.eventType || "") === payload.eventType &&
            String(item.eventDate || "") === payload.eventDate
          );
        });

        if (isDuplicate) {
          $("#inquiryFormFeedback")
            .addClass("is-error")
            .text("An inquiry for this email, event type, and date has already been submitted.");
          state.isSubmittingInquiry = false;
          $btn.prop("disabled", false).text("Submit Event Inquiry");
          return;
        }

        const record = {
          referenceId: generateDemoRef("INQ"),
          fullName: payload.fullName,
          email: payload.email.toLowerCase(),
          phone: payload.phone,
          eventType: payload.eventType,
          eventDate: payload.eventDate,
          location: payload.location,
          guests: payload.guests,
          preferredPackage: payload.preferredPackage || "Custom Bespoke Proposal",
          estimatedBudget: finalBudget,
          eventTheme: payload.eventTheme || "Tailored studio recommendation",
          venueStatus: payload.venueStatus || "Exploring venues",
          servicesRequired: payload.servicesRequired,
          additionalDetails: payload.additionalDetails || "None specified",
          submittedAt: new Date().toISOString(),
        };

        writeLocalDemoList(DEMO_STORAGE_KEYS.inquiries, existingRes.items.concat([record]));

        // Hide the form while displaying full submitted info, then auto-refresh back to Step 1
        clearInquiryTimers();
        $("#eventInquiryForm").addClass("d-none");
        let secondsLeft = 6;

        $("#inquiryConfirmationPanel")
          .removeClass("d-none")
          .html(
            '<span class="confirmation-ref">Inquiry Submitted &middot; ' +
              escapeHtml(record.referenceId) +
              "</span>" +
              '<h3 class="mb-2">Thank you, ' +
              escapeHtml(record.fullName) +
              ".</h3>" +
              '<p class="mb-3">Your event inquiry has been submitted to Eventora. Here is a summary of everything you shared:</p>' +
              '<div class="inquiry-review-box mb-3">' +
              '<div class="review-grid">' +
              "<div><strong>Full Name</strong><span>" +
              escapeHtml(record.fullName) +
              "</span></div>" +
              "<div><strong>Email Address</strong><span>" +
              escapeHtml(record.email) +
              "</span></div>" +
              "<div><strong>Phone / WhatsApp</strong><span>" +
              escapeHtml(record.phone) +
              "</span></div>" +
              "<div><strong>Event Type</strong><span>" +
              escapeHtml(record.eventType) +
              "</span></div>" +
              "<div><strong>Preferred Date &amp; Location</strong><span>" +
              escapeHtml(record.eventDate + " · " + record.location) +
              "</span></div>" +
              "<div><strong>Guest Scale</strong><span>" +
              escapeHtml(record.guests) +
              "</span></div>" +
              "<div><strong>Package Tier</strong><span>" +
              escapeHtml(record.preferredPackage) +
              "</span></div>" +
              "<div><strong>Budget Estimate</strong><span>" +
              escapeHtml(record.estimatedBudget) +
              "</span></div>" +
              "<div><strong>Theme / Style</strong><span>" +
              escapeHtml(record.eventTheme) +
              "</span></div>" +
              "<div><strong>Venue Status</strong><span>" +
              escapeHtml(record.venueStatus) +
              "</span></div>" +
              '<div style="grid-column: 1 / -1;"><strong>Services Required</strong><span>' +
              escapeHtml(record.servicesRequired.join(", ")) +
              "</span></div>" +
              '<div style="grid-column: 1 / -1;"><strong>Additional Notes</strong><span>' +
              escapeHtml(record.additionalDetails) +
              "</span></div>" +
              "</div>" +
              "</div>" +
              '<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2">' +
              '<span class="small text-muted" id="inquiryRefreshCountdown">Form will refresh automatically in ' +
              secondsLeft +
              "s...</span>" +
              '<button type="button" class="btn-studio-outline" id="resetInquiryNowBtn">Start New Inquiry</button>' +
              "</div>"
          );

        state.timers.inquiryCountdown = setInterval(function () {
          secondsLeft -= 1;
          if (secondsLeft > 0) {
            $("#inquiryRefreshCountdown").text("Form will refresh automatically in " + secondsLeft + "s...");
          }
        }, 1000);

        state.timers.inquiryReset = setTimeout(function () {
          resetAndShowInquiryForm();
        }, 6000);

        state.isSubmittingInquiry = false;
        $btn.prop("disabled", false).text("Submit Event Inquiry");
        scrollToSection("#inquiryWizardCard");
      }, 260);
    });

    $(document).on("click", "#resetInquiryNowBtn", function () {
      resetAndShowInquiryForm();
    });
  }

  /* --------------------------------------------------------------------------
     Team & Testimonials
     -------------------------------------------------------------------------- */
  function renderTeamCards(teamList) {
    state.team = teamList;
    const html = state.team
      .map(function (member) {
        return (
          '<article class="team-profile-card">' +
          '<div class="team-portrait-frame">' +
          '<img src="' +
          escapeHtml(member.portrait) +
          '" alt="' +
          escapeHtml(member.name) +
          '" referrerpolicy="no-referrer" loading="lazy" />' +
          "</div>" +
          '<div class="team-profile-body">' +
          '<span class="team-role">' +
          escapeHtml(member.role) +
          "</span>" +
          '<h3 class="team-name">' +
          escapeHtml(member.name) +
          "</h3>" +
          '<p class="team-bio">' +
          escapeHtml(member.bio) +
          "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
    $("#teamGrid").html(html);
  }

  function loadTeam() {
    $.getJSON("/api/team")
      .done(function (res) {
        if (res && res.success && Array.isArray(res.team)) {
          renderTeamCards(res.team);
        }
      })
      .fail(function () {
        $.getJSON("/static/data/team.json").done(function (data) {
          if (Array.isArray(data)) renderTeamCards(data);
        });
      });
  }

  function loadTestimonials() {
    $.getJSON("/api/testimonials")
      .done(function (res) {
        if (res && res.success && Array.isArray(res.testimonials)) {
          state.testimonials = res.testimonials;
          renderTestimonialSlide();
        }
      })
      .fail(function () {
        $.getJSON("/static/data/testimonials.json").done(function (data) {
          if (Array.isArray(data)) {
            state.testimonials = data;
            renderTestimonialSlide();
          }
        });
      });
  }

  function renderTestimonialSlide() {
    if (!state.testimonials.length) return;
    const item = state.testimonials[state.activeTestimonialIndex];
    const stars = "★".repeat(Math.max(1, Math.min(5, Number(item.rating || 5))));

    $("#testimonialStage").html(
      '<div class="testimonial-slide-content">' +
        '<div class="testimonial-stars" aria-label="Rated ' +
        escapeHtml(item.rating) +
        ' out of 5">' +
        stars +
        "</div>" +
        '<blockquote class="testimonial-quote">&ldquo;' +
        escapeHtml(item.quote) +
        '&rdquo;</blockquote>' +
        '<div class="testimonial-author">' +
        '<span class="author-initials" aria-hidden="true">' +
        escapeHtml(item.initials) +
        "</span>" +
        "<div>" +
        '<span class="author-name">' +
        escapeHtml(item.clientName) +
        "</span>" +
        '<span class="author-event">' +
        escapeHtml(item.eventType) +
        "</span>" +
        "</div>" +
        "</div>" +
        "</div>"
    );

    const dotsHtml = state.testimonials
      .map(function (_t, idx) {
        const activeClass = idx === state.activeTestimonialIndex ? " active" : "";
        return (
          '<button type="button" class="testimonial-dot' +
          activeClass +
          '" data-slide-idx="' +
          idx +
          '" aria-label="Show review ' +
          (idx + 1) +
          '"></button>'
        );
      })
      .join("");
    $("#testimonialDots").html(dotsHtml);
  }

  /* --------------------------------------------------------------------------
     Gallery & Lightbox
     -------------------------------------------------------------------------- */
  function getGalleryColumnCount() {
    if (window.innerWidth >= 992) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function renderGallery() {
    const items =
      state.activeGalleryCategory === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(function (g) {
            return g.category === state.activeGalleryCategory;
          });

    state.filteredGalleryItems = items;
    const colCount = getGalleryColumnCount();
    state.galleryColumnCount = colCount;

    const columns = Array.from({ length: colCount }, function () {
      return [];
    });

    items.forEach(function (item, idx) {
      const ratioClass = "ratio-" + (item.aspect || "landscape");
      const tileHtml =
        '<figure class="gallery-tile ' +
        ratioClass +
        '" tabindex="0" role="button" data-gallery-idx="' +
        idx +
        '" aria-label="View ' +
        escapeHtml(item.title) +
        '">' +
        '<div class="gallery-tile-media">' +
        '<img src="' +
        escapeHtml(item.image) +
        '" alt="' +
        escapeHtml(item.title) +
        '" referrerpolicy="no-referrer" loading="lazy" />' +
        '<span class="gallery-zoom-chip" aria-hidden="true"><i class="bi bi-arrows-fullscreen"></i></span>' +
        "</div>" +
        '<figcaption class="gallery-caption-bar">' +
        "<div><span>" +
        escapeHtml(item.category) +
        "</span><strong>" +
        escapeHtml(item.title) +
        "</strong></div>" +
        '<span class="gallery-view-arrow" aria-hidden="true"><i class="bi bi-arrow-up-right"></i></span>' +
        "</figcaption>" +
        "</figure>";

      columns[idx % colCount].push(tileHtml);
    });

    const html = columns
      .map(function (colItems) {
        return '<div class="gallery-col">' + colItems.join("") + "</div>";
      })
      .join("");

    $("#galleryMasonry").html(html);
  }

  function showLightbox(index) {
    if (!state.filteredGalleryItems.length) return;
    const total = state.filteredGalleryItems.length;
    state.activeLightboxIndex = ((index % total) + total) % total;
    const item = state.filteredGalleryItems[state.activeLightboxIndex];

    $("#lightboxCategory").text(item.category);
    $("#lightboxCaptionTitle").text(item.title);
    $("#lightboxImage").attr("src", item.image).attr("alt", item.title);
    $("#lightboxDescription").text(item.description);

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("galleryLightboxModal"));
    modal.show();
  }

  /* --------------------------------------------------------------------------
     FAQ, Contact Consultation & Newsletter
     -------------------------------------------------------------------------- */
  function initFaqAccordion() {
    $("#faqAccordion").on("click", ".faq-question", function () {
      const $item = $(this).closest(".faq-item");
      const $answer = $item.find(".faq-answer");
      const isOpen = $item.hasClass("active");

      $("#faqAccordion .faq-item").not($item).removeClass("active").find(".faq-answer").slideUp(240);
      $("#faqAccordion .faq-question").attr("aria-expanded", "false");

      if (isOpen) {
        $item.removeClass("active");
        $answer.slideUp(240);
        $(this).attr("aria-expanded", "false");
      } else {
        $item.addClass("active");
        $answer.slideDown(240);
        $(this).attr("aria-expanded", "true");
      }
    });
  }

  function clearContactTimers() {
    if (state.timers.contactReset) {
      clearTimeout(state.timers.contactReset);
      state.timers.contactReset = null;
    }
    if (state.timers.contactCountdown) {
      clearInterval(state.timers.contactCountdown);
      state.timers.contactCountdown = null;
    }
  }

  function resetAndShowContactForm() {
    clearContactTimers();
    $("#contactConfirmationPanel").addClass("d-none").empty();
    $("#contactConsultationForm")[0].reset();
    $("#contactConsultationForm .studio-input-light").removeClass("is-valid is-invalid");
    $("#contactConsultationForm [data-con-error]").text("");
    $("#contactFormFeedback").removeClass("is-error is-success").text("");
    $("#contactConsultationForm").removeClass("d-none");
  }

  function validateConsultationForm() {
    let valid = true;
    const nameErr = validateNameValue($("#conName").val());
    const emailErr = validateEmailValue($("#conEmail").val());
    const phoneErr = validatePhoneValue($("#conPhone").val());
    const eventTypeVal = $("#conEventType").val();
    const dateErr = validateTentativeDateValue($("#conDate").val());
    const msgErr = validateConsultationMessageValue($("#conMessage").val());

    if (!setFieldValidation($("#conName"), $('[data-con-error="name"]'), nameErr)) valid = false;
    if (!setFieldValidation($("#conEmail"), $('[data-con-error="email"]'), emailErr)) valid = false;
    if (!setFieldValidation($("#conPhone"), $('[data-con-error="phone"]'), phoneErr)) valid = false;

    if (!eventTypeVal) {
      setFieldValidation($("#conEventType"), $('[data-con-error="eventType"]'), "Please choose an event type.");
      valid = false;
    } else {
      setFieldValidation($("#conEventType"), $('[data-con-error="eventType"]'), "");
    }

    if (!setOptionalFieldValidation($("#conDate"), $('[data-con-error="preferredDate"]'), dateErr)) {
      valid = false;
    }

    if (!setFieldValidation($("#conMessage"), $('[data-con-error="message"]'), msgErr)) {
      valid = false;
    }

    return valid;
  }

  function initConsultationForm() {
    $("#conName").on("input blur", function () {
      setFieldValidation($(this), $('[data-con-error="name"]'), validateNameValue($(this).val()));
    });

    $("#conEmail").on("blur", function () {
      setFieldValidation($(this), $('[data-con-error="email"]'), validateEmailValue($(this).val()));
    });

    $("#conPhone").on("input blur", function () {
      setFieldValidation($(this), $('[data-con-error="phone"]'), validatePhoneValue($(this).val()));
    });

    $("#conEventType").on("change blur", function () {
      const err = $(this).val() ? "" : "Please choose an event type.";
      setFieldValidation($(this), $('[data-con-error="eventType"]'), err);
    });

    $("#conDate").on("input blur", function () {
      setOptionalFieldValidation($(this), $('[data-con-error="preferredDate"]'), validateTentativeDateValue($(this).val()));
    });

    $("#conMessage").on("input blur", function () {
      setFieldValidation($(this), $('[data-con-error="message"]'), validateConsultationMessageValue($(this).val()));
    });

    $("#contactConsultationForm").on("submit", function (e) {
      e.preventDefault();
      if (state.isSubmittingContact) return;
      $("#contactFormFeedback").removeClass("is-error is-success").text("");

      if (!validateConsultationForm()) {
        $("#contactFormFeedback")
          .addClass("is-error")
          .text("Please fix the highlighted fields before submitting.");
        return;
      }

      const payload = {
        name: $("#conName").val().trim(),
        email: $("#conEmail").val().trim().toLowerCase(),
        phone: normalizePhoneValue($("#conPhone").val()),
        eventType: $("#conEventType").val(),
        preferredDate: $("#conDate").val().trim(),
        message: $("#conMessage").val().trim(),
      };

      state.isSubmittingContact = true;
      const $btn = $("#contactSubmitBtn");
      $btn.prop("disabled", true).text("Sending Request...");

      setTimeout(function () {
        const existingRes = readLocalDemoList(DEMO_STORAGE_KEYS.contacts);

        const isDuplicate = existingRes.items.some(function (item) {
          return (
            item &&
            String(item.email || "").toLowerCase() === payload.email &&
            String(item.message || "").trim() === payload.message
          );
        });

        if (isDuplicate) {
          $("#contactFormFeedback")
            .addClass("is-error")
            .text("This consultation request has already been submitted.");
          state.isSubmittingContact = false;
          $btn.prop("disabled", false).text("Send Consultation Request");
          return;
        }

        const refId = generateDemoRef("CON");
        const record = {
          id: refId,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          eventType: payload.eventType,
          preferredDate: payload.preferredDate || "Flexible / To be discussed",
          message: payload.message,
          submittedAt: new Date().toISOString(),
        };

        writeLocalDemoList(DEMO_STORAGE_KEYS.contacts, existingRes.items.concat([record]));

        // Hide consultation form while showing submitted details, then auto-refresh after 6s
        clearContactTimers();
        $("#contactConsultationForm").addClass("d-none");
        let secondsLeft = 6;

        $("#contactConfirmationPanel")
          .removeClass("d-none")
          .html(
            '<span class="confirmation-ref">Consultation Submitted &middot; ' +
              escapeHtml(record.id) +
              "</span>" +
              '<h4 class="mb-2" style="font-size:1.35rem;">Thank you, ' +
              escapeHtml(record.name) +
              ".</h4>" +
              '<p class="small mb-3">Your consultation request has been submitted to our planning desk. Here are the details you sent:</p>' +
              '<div class="inquiry-review-box mb-3">' +
              '<div class="review-grid">' +
              "<div><strong>Full Name</strong><span>" +
              escapeHtml(record.name) +
              "</span></div>" +
              "<div><strong>Email Address</strong><span>" +
              escapeHtml(record.email) +
              "</span></div>" +
              "<div><strong>Phone Number</strong><span>" +
              escapeHtml(record.phone) +
              "</span></div>" +
              "<div><strong>Event Type</strong><span>" +
              escapeHtml(record.eventType) +
              "</span></div>" +
              "<div><strong>Tentative Date</strong><span>" +
              escapeHtml(record.preferredDate) +
              "</span></div>" +
              '<div style="grid-column: 1 / -1;"><strong>Event Notes</strong><span>' +
              escapeHtml(record.message) +
              "</span></div>" +
              "</div>" +
              "</div>" +
              '<div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2">' +
              '<span class="small text-muted" id="contactRefreshCountdown">Form will refresh automatically in ' +
              secondsLeft +
              "s...</span>" +
              '<button type="button" class="btn-studio-outline" id="resetContactNowBtn">New Consultation</button>' +
              "</div>"
          );

        state.timers.contactCountdown = setInterval(function () {
          secondsLeft -= 1;
          if (secondsLeft > 0) {
            $("#contactRefreshCountdown").text("Form will refresh automatically in " + secondsLeft + "s...");
          }
        }, 1000);

        state.timers.contactReset = setTimeout(function () {
          resetAndShowContactForm();
        }, 6000);

        state.isSubmittingContact = false;
        $btn.prop("disabled", false).text("Send Consultation Request");
      }, 260);
    });

    $(document).on("click", "#resetContactNowBtn", function () {
      resetAndShowContactForm();
    });
  }

  function initNewsletterForm() {
    $("#newsletterEmail").on("blur", function () {
      const val = $(this).val().trim();
      const $fb = $("#newsletterFeedback");
      if (!val) {
        $fb.removeClass("is-success is-error").text("");
        return;
      }
      const err = validateEmailValue(val);
      if (err) {
        $fb.removeClass("is-success").addClass("is-error").text(err);
      } else {
        $fb.removeClass("is-error").text("");
      }
    });

    $("#newsletterForm").on("submit", function (e) {
      e.preventDefault();
      if (state.isSubmittingNewsletter) return;

      if (state.timers.newsletterReset) {
        clearTimeout(state.timers.newsletterReset);
        state.timers.newsletterReset = null;
      }

      const email = $("#newsletterEmail").val().trim();
      const $fb = $("#newsletterFeedback");
      const $btn = $("#newsletterSubmitBtn");
      const emailErr = validateEmailValue(email);
      $fb.removeClass("is-success is-error").text("");

      if (emailErr) {
        $fb.addClass("is-error").text(emailErr);
        return;
      }

      state.isSubmittingNewsletter = true;
      $btn.prop("disabled", true).text("Joining...");

      setTimeout(function () {
        const normalizedEmail = email.toLowerCase();
        const existingRes = readLocalDemoList(DEMO_STORAGE_KEYS.newsletter);

        const alreadySaved = existingRes.items.some(function (sub) {
          return sub && String(sub.email || "").trim().toLowerCase() === normalizedEmail;
        });

        if (alreadySaved) {
          $fb
            .addClass("is-success")
            .text(normalizedEmail + " is already subscribed to Eventora's seasonal journal.");
          $("#newsletterForm")[0].reset();
          state.isSubmittingNewsletter = false;
          $btn.prop("disabled", false).text("Join");
          state.timers.newsletterReset = setTimeout(function () {
            $fb.removeClass("is-success is-error").text("");
          }, 5000);
          return;
        }

        const record = {
          id: generateDemoRef("SUB"),
          email: normalizedEmail,
          subscribedAt: new Date().toISOString(),
        };

        writeLocalDemoList(DEMO_STORAGE_KEYS.newsletter, existingRes.items.concat([record]));

        $fb
          .addClass("is-success")
          .text("Subscribed! (" + normalizedEmail + ") Seasonal styling notes and studio lookbooks are now unlocked for you.");
        $("#newsletterForm")[0].reset();

        state.timers.newsletterReset = setTimeout(function () {
          $fb.removeClass("is-success is-error").text("");
        }, 5000);

        state.isSubmittingNewsletter = false;
        $btn.prop("disabled", false).text("Join");
      }, 240);
    });
  }

  /* --------------------------------------------------------------------------
     Delegated Interactive Triggers & Boot
     -------------------------------------------------------------------------- */
  function bindInteractiveHandlers() {
    $(document).on("click", ".request-service-btn", function () {
      prefillInquiryWizard({
        eventType: $(this).data("eventType"),
        serviceNote: $(this).data("serviceName"),
      });
    });

    $(document).on("click", ".inquiry-prefill-btn", function (e) {
      e.preventDefault();
      prefillInquiryWizard({
        eventType: $(this).data("eventType"),
        theme: $(this).data("theme"),
      });
    });

    $(document).on("click", ".select-package-btn", function () {
      prefillInquiryWizard({
        packageName: $(this).data("packageName"),
      });
    });

    $(document).on("click", ".use-moodboard-btn", function () {
      prefillInquiryWizard({
        eventType: $(this).data("eventType"),
        theme: $(this).data("theme"),
      });
    });

    $("#portfolioFilters").on("click", ".filter-tab", function () {
      const cat = $(this).data("category");
      state.activeProjectCategory = cat;
      $("#portfolioFilters .filter-tab").removeClass("active");
      $(this).addClass("active");
      loadProjects(cat);
    });

    $(document).on("click", ".view-project-btn", function () {
      openProjectModal($(this).data("projectId"));
    });

    $("#modalPlanSimilarBtn").on("click", function () {
      const modal = bootstrap.Modal.getInstance(document.getElementById("projectDetailModal"));
      if (modal) modal.hide();
      prefillInquiryWizard({
        eventType: $(this).data("eventType"),
        theme: $(this).data("theme"),
      });
    });

    $("#processStepsNav").on("click", ".process-step-btn", function () {
      state.activeProcessIndex = Number($(this).data("processIdx")) || 0;
      renderProcessSteps();
    });

    $("#moodboardTabs").on("click", ".moodboard-tab", function () {
      state.activeMoodboardKey = $(this).data("moodKey");
      renderMoodboards();
    });

    $("#testimonialPrev").on("click", function () {
      if (!state.testimonials.length) return;
      state.activeTestimonialIndex =
        (state.activeTestimonialIndex - 1 + state.testimonials.length) % state.testimonials.length;
      renderTestimonialSlide();
    });

    $("#testimonialNext").on("click", function () {
      if (!state.testimonials.length) return;
      state.activeTestimonialIndex = (state.activeTestimonialIndex + 1) % state.testimonials.length;
      renderTestimonialSlide();
    });

    $("#testimonialDots").on("click", ".testimonial-dot", function () {
      state.activeTestimonialIndex = Number($(this).data("slideIdx")) || 0;
      renderTestimonialSlide();
    });

    $("#galleryFilters").on("click", ".filter-tab", function () {
      state.activeGalleryCategory = $(this).data("galleryCat");
      $("#galleryFilters .filter-tab").removeClass("active");
      $(this).addClass("active");
      renderGallery();
    });

    $("#galleryMasonry").on("click", ".gallery-tile", function () {
      showLightbox(Number($(this).data("galleryIdx")) || 0);
    });

    $("#galleryMasonry").on("keydown", ".gallery-tile", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showLightbox(Number($(this).data("galleryIdx")) || 0);
      }
    });

    $("#lightboxPrevBtn").on("click", function () {
      showLightbox(state.activeLightboxIndex - 1);
    });

    $("#lightboxNextBtn").on("click", function () {
      showLightbox(state.activeLightboxIndex + 1);
    });

    $(window).on("resize", function () {
      const nextCols = getGalleryColumnCount();
      if (nextCols !== state.galleryColumnCount) {
        renderGallery();
      }
    });
  }

  $(function () {
    $("#copyrightYear").text(new Date().getFullYear());
    renderFooterSocials();
    initNavigation();
    bindInteractiveHandlers();
    renderProcessSteps();
    renderMoodboards();
    renderGallery();
    initInquiryWizard();
    initFaqAccordion();
    initConsultationForm();
    initNewsletterForm();

    loadServices();
    loadProjects("All");
    loadPackages();
    loadTeam();
    loadTestimonials();
  });
})(jQuery);
