/* ==========================================================================
   EVENTORA — Full-Service Event Management & Design Studio
   Frontend Application Script (Vanilla JS + jQuery + Bootstrap 5)
   ========================================================================== */

(function ($) {
  "use strict";

  const state = {
    services: [],
    projects: [],
    packages: [],
    testimonials: [],
    team: [],
    activeProjectCategory: "All",
    activeProcessIndex: 0,
    activeMoodboardKey: "elegant-wedding",
    activeTestimonialIndex: 0,
    activeGalleryCategory: "All",
    filteredGalleryItems: [],
    activeLightboxIndex: 0,
    wizardStep: 1,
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
      image: "/static/images/agency-ivory-wedding.jpg",
      description: "Tall ivory floral columns and tapered candlelight styled for a 320-guest evening Walima.",
    },
    {
      id: "GAL-02",
      title: "Saffron Courtyard Mehndi",
      category: "Decor",
      image: "/static/images/agency-mehndi-garden.jpg",
      description: "Marigold overhead rafters, dusty rose textiles, and pierced-brass lanterns at dusk.",
    },
    {
      id: "GAL-03",
      title: "Glass Conservatory Gala",
      category: "Corporate",
      image: "/static/images/hero-gala.jpg",
      description: "Formal evening corporate awards dinner hosted inside a chandelier-lit conservatory.",
    },
    {
      id: "GAL-04",
      title: "Travertine Press Showcase",
      category: "Product Launches",
      image: "/static/images/agency-product-launch.jpg",
      description: "Bespoke stone plinth displays and curated editorial lighting for a luxury product reveal.",
    },
    {
      id: "GAL-05",
      title: "Botanical Milestone Dinner",
      category: "Private Celebrations",
      image: "/static/images/agency-luxury-birthday.jpg",
      description: "Candlelit glasshouse celebration with burgundy dahlias and custom calligraphy menus.",
    },
    {
      id: "GAL-06",
      title: "Estate Lawn Floral Pergola",
      category: "Weddings",
      image: "/static/images/gallery-wedding.jpg",
      description: "Long outdoor banquet tables framed by timber floral arches and warm festoon glow.",
    },
    {
      id: "GAL-07",
      title: "Linen & Candlelight Study",
      category: "Event Styling",
      image: "/static/images/gallery-soiree.jpg",
      description: "Refined tableware, unbleached linen, and balanced amber illumination for intimate dinners.",
    },
    {
      id: "GAL-08",
      title: "Architectural Lighting Plot",
      category: "Decor",
      image: "/static/images/blog-lighting.jpg",
      description: "Layered architectural warm lighting design transforming neutral reception rooms.",
    },
    {
      id: "GAL-09",
      title: "Executive Summit Pavilion",
      category: "Corporate",
      image: "/static/images/event-business-summit.jpg",
      description: "Structured keynote stage and executive hospitality flow for annual leadership summits.",
    },
  ];

  const NAME_REGEX = /^[A-Za-zÀ-ÖØ-öø-ÿ\s.'-]{2,80}$/;
  const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
  const PHONE_REGEX = /^\d{11}$/;
  const LOCATION_REGEX = /^[A-Za-z0-9\s,.'-]{2,120}$/;

  function getTodayIsoDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function validateNameValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please enter your full name.";
    if (/\d/.test(val)) return "Numbers are not allowed in the name field. Please use letters only.";
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    if (!NAME_REGEX.test(val) || letterCount < 2) {
      return "Please enter a valid name using letters only (at least 2 letters).";
    }
    return "";
  }

  function validateEmailValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please enter your email address.";
    if (!EMAIL_REGEX.test(val)) return "Please enter a valid email address (e.g., name@example.com).";
    return "";
  }

  function validatePhoneValue(raw) {
    const val = (raw || "").trim();
    if (!val) return "Please enter an 11-digit phone number.";
    if (!/^\d+$/.test(val)) return "Phone number must contain numeric digits only (11 digits, e.g., 03001234567).";
    if (!PHONE_REGEX.test(val)) return "Phone number must be exactly 11 digits (currently " + val.length + "/11).";
    return "";
  }

  function validateLocationValue(raw) {
    const val = (raw || "").trim();
    const letterCount = (val.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g) || []).length;
    if (!val || !LOCATION_REGEX.test(val) || letterCount < 2) {
      return "Please enter a valid city or venue location.";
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

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function scrollToSection(selector) {
    const $target = $(selector);
    if (!$target.length) return;
    const headerHeight = $("#siteHeader").outerHeight() || 74;
    const topPos = Math.max(0, $target.offset().top - headerHeight + 2);
    $("html, body").animate({ scrollTop: topPos }, 520);
  }

  /* --------------------------------------------------------------------------
     Navigation & Header Behavior
     -------------------------------------------------------------------------- */
  function initNavigation() {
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
          const collapseEl = document.getElementById("mainNavCollapse");
          if (collapseEl && collapseEl.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
          }
        }
      }
    );

    $("#backToTopBtn").on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 520);
    });
  }

  function highlightActiveNav() {
    const scrollPos = $(window).scrollTop() + 140;
    const sections = ["hero", "services", "portfolio", "packages", "process", "about", "contact"];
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
        $("#servicesEditorialList").html('<p class="text-danger">Unable to load studio services right now.</p>');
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
    const query = category && category !== "All" ? "?category=" + encodeURIComponent(category) : "";
    $.getJSON("/api/projects" + query)
      .done(function (res) {
        if (res && res.success && Array.isArray(res.projects)) {
          state.projects = res.projects;
          renderProjects();
        }
      })
      .fail(function () {
        $("#portfolioShowcase").html('<p class="text-danger">Unable to load portfolio projects right now.</p>');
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
        $("#packagesEditorialWrap").html('<p class="text-danger">Unable to load event packages right now.</p>');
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
  function prefillInquiryWizard(options) {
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

    // Ensure wizard form is visible if previously submitted
    $("#inquiryConfirmationPanel").addClass("d-none").empty();
    $("#eventInquiryForm").removeClass("d-none");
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

  function validateWizardStep(stepNum) {
    clearInquiryErrors();
    let valid = true;

    if (stepNum === 1) {
      if (!$("#inqEventType").val()) {
        setFieldValidation($("#inqEventType"), $('[data-error-for="eventType"]'), "Please select an event type.");
        valid = false;
      } else {
        setFieldValidation($("#inqEventType"), $('[data-error-for="eventType"]'), "");
      }

      const dateVal = $("#inqEventDate").val();
      if (!dateVal) {
        setFieldValidation($("#inqEventDate"), $('[data-error-for="eventDate"]'), "Please pick a preferred event date.");
        valid = false;
      } else if (dateVal < getTodayIsoDate()) {
        setFieldValidation($("#inqEventDate"), $('[data-error-for="eventDate"]'), "Please choose today or a future event date.");
        valid = false;
      } else {
        setFieldValidation($("#inqEventDate"), $('[data-error-for="eventDate"]'), "");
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
      if ($("#inqBudget").val() === "Custom Budget" && $("#inqCustomBudget").val().trim().length < 2) {
        setFieldValidation($("#inqCustomBudget"), $('[data-error-for="customBudget"]'), "Please enter your custom budget estimate.");
        valid = false;
      }
    } else if (stepNum === 3) {
      const checkedCount = $('input[name="servicesRequired"]:checked').length;
      if (checkedCount === 0) {
        $('[data-error-for="servicesRequired"]').text("Please choose at least one service.");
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
      phone: $("#inqPhone").val().trim(),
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
    $("#inqEventDate").attr("min", getTodayIsoDate());

    $("#inqFullName").on("input blur", function () {
      setFieldValidation($(this), $('[data-error-for="fullName"]'), validateNameValue($(this).val()));
    });

    $("#inqEmail").on("blur", function () {
      setFieldValidation($(this), $('[data-error-for="email"]'), validateEmailValue($(this).val()));
    });

    $("#inqPhone").on("input blur", function () {
      setFieldValidation($(this), $('[data-error-for="phone"]'), validatePhoneValue($(this).val()));
    });

    $("#inqLocation").on("blur", function () {
      setFieldValidation($(this), $('[data-error-for="location"]'), validateLocationValue($(this).val()));
    });

    $("#inqBudget").on("change", function () {
      const isCustom = $(this).val() === "Custom Budget";
      $("#customBudgetWrap").toggleClass("d-none", !isCustom);
      if (!isCustom) {
        $('[data-error-for="customBudget"]').text("");
      }
    });

    $("#wizardNextBtn").on("click", function () {
      if (validateWizardStep(state.wizardStep)) {
        goToWizardStep(Math.min(4, state.wizardStep + 1));
      }
    });

    $("#wizardPrevBtn").on("click", function () {
      clearInquiryErrors();
      goToWizardStep(Math.max(1, state.wizardStep - 1));
    });

    $("#eventInquiryForm").on("submit", function (e) {
      e.preventDefault();
      if (!validateWizardStep(4)) return;

      const $btn = $("#wizardSubmitBtn");
      $btn.prop("disabled", true).text("Submitting Inquiry...");

      $.ajax({
        url: "/api/inquiries",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(gatherInquiryPayload()),
      })
        .done(function (res) {
          if (res && res.success && res.inquiry) {
            const inq = res.inquiry;
            $("#eventInquiryForm").addClass("d-none");
            $("#inquiryConfirmationPanel")
              .removeClass("d-none")
              .html(
                '<span class="confirmation-ref">Inquiry Recorded &middot; ' +
                  escapeHtml(inq.referenceId) +
                  "</span>" +
                  '<h3 class="mb-2">Thank you, ' +
                  escapeHtml(inq.fullName) +
                  ".</h3>" +
                  '<p class="mb-3">' +
                  escapeHtml(res.message) +
                  "</p>" +
                  '<div class="inquiry-review-box mb-4">' +
                  '<div class="review-grid">' +
                  "<div><strong>Event Type</strong><span>" +
                  escapeHtml(inq.eventType) +
                  "</span></div>" +
                  "<div><strong>Preferred Date &amp; Location</strong><span>" +
                  escapeHtml(inq.eventDate + " · " + inq.location) +
                  "</span></div>" +
                  "<div><strong>Package Tier</strong><span>" +
                  escapeHtml(inq.preferredPackage) +
                  "</span></div>" +
                  "<div><strong>Budget Estimate</strong><span>" +
                  escapeHtml(inq.estimatedBudget) +
                  "</span></div>" +
                  "</div>" +
                  "</div>" +
                  '<button type="button" class="btn-studio-outline" id="startAnotherInquiryBtn">Submit Another Brief</button>'
              );
          }
        })
        .fail(function (xhr) {
          const resp = xhr.responseJSON || {};
          if (resp.errors) {
            Object.keys(resp.errors).forEach(function (key) {
              $('[data-error-for="' + key + '"]').text(resp.errors[key]);
            });
          }
          $("#inquiryFormFeedback")
            .addClass("is-error")
            .text(resp.message || "Please review your details and try again.");
        })
        .always(function () {
          $btn.prop("disabled", false).text("Submit Event Inquiry");
        });
    });

    $(document).on("click", "#startAnotherInquiryBtn", function () {
      $("#eventInquiryForm")[0].reset();
      $("#customBudgetWrap").addClass("d-none");
      clearInquiryErrors();
      $("#inquiryConfirmationPanel").addClass("d-none").empty();
      $("#eventInquiryForm").removeClass("d-none");
      goToWizardStep(1);
    });
  }

  /* --------------------------------------------------------------------------
     Team & Testimonials
     -------------------------------------------------------------------------- */
  function loadTeam() {
    $.getJSON("/api/team").done(function (res) {
      if (res && res.success && Array.isArray(res.team)) {
        state.team = res.team;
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
    });
  }

  function loadTestimonials() {
    $.getJSON("/api/testimonials").done(function (res) {
      if (res && res.success && Array.isArray(res.testimonials)) {
        state.testimonials = res.testimonials;
        renderTestimonialSlide();
      }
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
  function renderGallery() {
    const items =
      state.activeGalleryCategory === "All"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(function (g) {
            return g.category === state.activeGalleryCategory;
          });

    state.filteredGalleryItems = items;

    const html = items
      .map(function (item, idx) {
        return (
          '<figure class="gallery-tile" tabindex="0" role="button" data-gallery-idx="' +
          idx +
          '" aria-label="View ' +
          escapeHtml(item.title) +
          '">' +
          '<img src="' +
          escapeHtml(item.image) +
          '" alt="' +
          escapeHtml(item.title) +
          '" referrerpolicy="no-referrer" loading="lazy" />' +
          '<figcaption class="gallery-caption-bar">' +
          "<div><span>" +
          escapeHtml(item.category) +
          "</span><strong>" +
          escapeHtml(item.title) +
          "</strong></div>" +
          '<i class="bi bi-arrows-fullscreen" aria-hidden="true"></i>' +
          "</figcaption>" +
          "</figure>"
        );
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

  function validateConsultationForm() {
    let valid = true;
    const nameErr = validateNameValue($("#conName").val());
    const emailErr = validateEmailValue($("#conEmail").val());
    const phoneErr = validatePhoneValue($("#conPhone").val());
    const eventTypeVal = $("#conEventType").val();
    const messageVal = $("#conMessage").val().trim();

    if (!setFieldValidation($("#conName"), $('[data-con-error="name"]'), nameErr)) valid = false;
    if (!setFieldValidation($("#conEmail"), $('[data-con-error="email"]'), emailErr)) valid = false;
    if (!setFieldValidation($("#conPhone"), $('[data-con-error="phone"]'), phoneErr)) valid = false;

    if (!eventTypeVal) {
      setFieldValidation($("#conEventType"), $('[data-con-error="eventType"]'), "Please choose an event type.");
      valid = false;
    } else {
      setFieldValidation($("#conEventType"), $('[data-con-error="eventType"]'), "");
    }

    if (messageVal.length < 10) {
      setFieldValidation(
        $("#conMessage"),
        $('[data-con-error="message"]'),
        "Please share a few details about your event (at least 10 characters)."
      );
      valid = false;
    } else {
      setFieldValidation($("#conMessage"), $('[data-con-error="message"]'), "");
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

    $("#conMessage").on("blur", function () {
      const val = $(this).val().trim();
      const err = val.length < 10 ? "Please share a few details about your event (at least 10 characters)." : "";
      setFieldValidation($(this), $('[data-con-error="message"]'), err);
    });

    $("#contactConsultationForm").on("submit", function (e) {
      e.preventDefault();
      $("#contactFormFeedback").removeClass("is-error is-success").text("");

      if (!validateConsultationForm()) {
        $("#contactFormFeedback")
          .addClass("is-error")
          .text("Please fix the highlighted fields before submitting.");
        return;
      }

      const payload = {
        name: $("#conName").val().trim(),
        email: $("#conEmail").val().trim(),
        phone: $("#conPhone").val().trim(),
        eventType: $("#conEventType").val(),
        preferredDate: $("#conDate").val().trim(),
        message: $("#conMessage").val().trim(),
      };

      const $btn = $("#contactSubmitBtn");
      $btn.prop("disabled", true).text("Sending Request...");

      $.ajax({
        url: "/api/contact",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(payload),
      })
        .done(function (res) {
          if (res && res.success) {
            $("#contactFormFeedback")
              .addClass("is-success")
              .text(res.message + (res.inquiryId ? " (Reference: " + res.inquiryId + ")" : ""));
            $("#contactConsultationForm")[0].reset();
            $("#contactConsultationForm .studio-input-light").removeClass("is-valid is-invalid");
          }
        })
        .fail(function (xhr) {
          const resp = xhr.responseJSON || {};
          if (resp.errors) {
            Object.keys(resp.errors).forEach(function (field) {
              $('[data-con-error="' + field + '"]').text(resp.errors[field]);
            });
          }
          $("#contactFormFeedback")
            .addClass("is-error")
            .text(resp.message || "Please complete the required consultation fields.");
        })
        .always(function () {
          $btn.prop("disabled", false).text("Send Consultation Request");
        });
    });
  }

  function initNewsletterForm() {
    $("#newsletterForm").on("submit", function (e) {
      e.preventDefault();
      const email = $("#newsletterEmail").val().trim();
      const $fb = $("#newsletterFeedback");
      const emailErr = validateEmailValue(email);
      $fb.text("");

      if (emailErr) {
        $fb.text(emailErr);
        return;
      }

      $.ajax({
        url: "/api/newsletter",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({ email: email }),
      })
        .done(function (res) {
          $fb.text(res.message || "Subscribed.");
          if (!res.alreadySubscribed) {
            $("#newsletterEmail").val("");
          }
        })
        .fail(function (xhr) {
          const resp = xhr.responseJSON || {};
          $fb.text(resp.message || "Please enter a valid email address.");
        });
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
  }

  $(function () {
    $("#copyrightYear").text(new Date().getFullYear());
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
