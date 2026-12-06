/* ==========================================================================
   USELESS COMPANY
   Interactive Engine: Canvas Doodles, GSAP ScrollTrigger, Cart, Modals & Jokes
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     1. PRODUCT CATALOG (REAL PHOTOS IN /images + MISSING FALLBACK)
     ------------------------------------------------------------------------ */
  const MYSTERY_BOX_PRICE = 189;

  const PRODUCTS = [
    {
      id: 'mystery-box',
      name: 'The Mystery Box of Regret',
      category: 'mystery',
      categoryLabel: '🎁 Mystery',
      price: MYSTERY_BOX_PRICE,
      value: MYSTERY_BOX_PRICE,
      isMystery: true,
      rating: '??/10',
      badge: 'Luck Based',
      secondaryBadge: 'No Refunds, No Hints',
      tilt: -1.8,
      image: 'images/mystery-box.jpg',
      alt: 'Sealed Mystery Box of Regret stamped with a giant question mark',
      shortDesc: 'Contains one (1) item. Could be priceless. Could be a sock. Even we don\'t know.',
      longDesc: 'Contents: classified. Value: between ₹0 and \'wow\'.',
      specs: {
        Contents: 'Classified',
        ValueRange: "Between ₹0 and 'wow'",
        Refunds: 'Strictly forbidden',
        Spoilers: 'None (stop asking)'
      },
      review: '"I paid ₹189 to feel something. That something was mild confusion." — Anonymous Optimist'
    },
    {
      id: 'bottled-silence',
      name: 'Bottled Silence',
      category: 'air',
      categoryLabel: 'Air & Nothing',
      price: 420,
      value: 1200,
      rarity: 'rare',
      isSignature: true,
      rating: '9.9/10',
      badge: 'Limited Edition',
      tilt: -2.4,
      image: 'images/silence.png',
      alt: 'Sealed glass bottle filled exclusively with library silence at 3 AM',
      shortDesc: 'A private reserve of silence, hand-decanted at 3 AM and priced like quiet has a waitlist.',
      longDesc: 'Our patented Acoustic Nullification Atelier isolates one uninterrupted moment from a library at 3 AM, then hand-decants it into numbered glass. Each 500ml reserve is sealed against ordinary conversation and carries the kind of provenance usually reserved for wine that tastes like a cellar.',
      whyYouNeed: 'Why you need this (you don’t): Your home is already quiet; now you can brag about it by the millilitre.',
      specs: {
        Volume: '500 ml of 0.00 dB',
        Weight: 'Emotionally heavy',
        Origin: 'A very awkward elevator',
        Warranty: 'Voided if you cough'
      },
      review: '"Opened it during a family Zoom call. Pure bliss for 0.4 seconds." — Lord Hush'
    },
    {
      id: 'invisible-umbrella',
      name: 'Invisible Umbrella',
      category: 'air',
      categoryLabel: 'Air & Nothing',
      price: 290,
      value: 790,
      rarity: 'rare',
      isSignature: true,
      rating: '9.8/10',
      badge: 'Ultra-Breathable',
      tilt: 1.9,
      invisible: true,
      image: 'images/umbrella.png',
      alt: 'Transparent invisible umbrella offering zero protection against rain',
      shortDesc: 'A bespoke negative-space canopy with 0% coverage and an aggressively exclusive price.',
      longDesc: 'Engineered from proprietary zero-micron optical airweave, this individually commissioned absence of a canopy blocks precisely 0% of rain while preserving the idea of your hairstyle for almost no time. Each unit is delivered with a certificate proving there was nothing to manufacture.',
      whyYouNeed: 'Why you need this (you don’t): A rain-soaked commute becomes a limited-edition performance piece.',
      specs: {
        Canopy: '100% Theoretical Mesh',
        Waterproofing: 'Aggressive Disappointment',
        Handle: 'Solid real plastic',
        SPF: 'Negligible'
      },
      review: '"People stare when I hold a stick in a thunderstorm. Iconic." — Raina Drenched'
    },
    {
      id: 'premium-air',
      name: 'Premium Air (Small Batch)',
      category: 'air',
      categoryLabel: 'Air & Nothing',
      price: 185,
      value: 2999,
      rarity: 'legendary',
      isSignature: true,
      rating: '9.6/10',
      badge: 'Artisanal Oxygen',
      tilt: -1.6,
      image: 'images/air.png',
      alt: 'Artisanal small-batch mountain air container',
      shortDesc: 'A numbered micro-batch of altitude, curated for collectors of very expensive breathing.',
      longDesc: 'Collected at 14,000 feet by our Air Sommelier and sealed at peak market conditions. This rare atmospheric release is 78% nitrogen, 21% confidence and 100% proof that ordinary breathing lacks the right packaging.',
      whyYouNeed: 'Why you need this (you don’t): Ordinary air hasn’t been curated at altitude and invoiced accordingly.',
      specs: {
        Composition: '78% Nitrogen, 21% Vibes',
        BatchSize: 'Whatever blew past',
        Calories: '0 kcal (Gluten-free)',
        Refillable: 'Just inhale outside'
      },
      review: '"I sniffed it once and felt ₹185 richer in spirit, poorer in wallet." — Sir Gasp'
    },
    {
      id: 'unfinished-notebook',
      name: 'The Dry Pen (Signature Edition)',
      category: 'stationery',
      categoryLabel: 'Stationery',
      price: 349,
      value: 40,
      rarity: 'common',
      isSignature: true,
      rating: '9.7/10',
      badge: 'Signature Nothing',
      tilt: 2.5,
      image: 'images/empty-pen.jpg',
      alt: 'Luxury pen that contains no ink and writes nothing',
      shortDesc: 'Ink: none. Potential: unlimited. Writes exactly nothing, beautifully.',
      longDesc: 'A precision-balanced instrument, finished in archival black and engineered to produce precisely zero marks. Its empty reservoir represents an untouched frontier of possibility, available at a price that makes stationery feel important.',
      whyYouNeed: 'Why you need this (you don’t): Your blank page deserves a pen that will never interrupt it.',
      specs: {
        Ink: 'None, by design',
        Output: 'Exactly nothing',
        Weight: 'Emotionally heavy',
        Edition: 'Signature, yet unsigned'
      },
      review: '"I signed nothing with it and immediately felt more exclusive." — Mira Draft'
    },
    {
      id: 'damaged-shoe',
      name: 'The Pre-Loved Damaged Shoe',
      category: 'footwear',
      categoryLabel: 'Footwear',
      price: 640,
      value: 1499,
      rarity: 'rare',
      rating: '9.9/10',
      badge: 'Pre-ruined',
      tilt: -2.8,
      image: 'images/shoe.jpg',
      alt: 'Single pre-ruined left shoe with distressed sole and toe hole',
      shortDesc: 'Hand-torn sole, genuine hole-in-toe. Pre-ruined so you don\'t have to.',
      longDesc: 'Distressed in Paris by dragging it behind a Vespa on cobblestones. Features an artisanal toe ventilation port and zero right-foot companion. Runway-ready misery.',
      specs: {
        Side: 'Strictly Left',
        Ventilation: 'Unplanned toe-hole',
        ArchSupport: 'Hostile',
        PairsWith: 'Nothing'
      },
      review: '"My left foot feels like an avant-garde museum." — Enzo Limping'
    },
    {
      id: 'lonely-sock',
      name: 'The Lonely Sock',
      category: 'footwear',
      categoryLabel: 'Footwear',
      price: 110,
      value: 89,
      rarity: 'common',
      rating: '9.5/10',
      badge: 'Partner Missing',
      tilt: 2.1,
      image: 'images/sock.jpg',
      alt: 'Single lonely sock sold without its matching pair',
      shortDesc: 'Its partner is gone. Ours is the only one who understands your pain.',
      longDesc: 'Pre-separated at birth by an industrial tumble dryer. Wear it on one foot to boldly announce that life is asymmetrical and your laundry habits are poetic.',
      specs: {
        Count: '1 (One, Uno, ∅+1)',
        ThreadCount: 'Melancholic Cotton',
        Size: 'Fits vibes 6–12',
        MatchRate: '0.00%'
      },
      review: '"Finally, a sock that matches my emotional availability." — Toby Oddfoot'
    },
    {
      id: 'cracked-protector',
      name: 'Cracked Screen Protector',
      category: 'gadgets',
      categoryLabel: 'Gadgets',
      price: 95,
      value: 75,
      rarity: 'common',
      rating: '9.7/10',
      badge: 'Already Cracked',
      tilt: -1.4,
      image: 'images/screen-protector.jpg',
      alt: 'Pre-cracked tempered glass phone screen protector',
      shortDesc: 'Saves you the stress of cracking it.',
      longDesc: 'Why spend three anxious months waiting for gravity to win? Our master glass-droppers shatter every tempered sheet in advance so you can relax immediately.',
      specs: {
        Hardness: '9H (Pre-defeated)',
        CrackPattern: 'Bespoke Spiderweb',
        Clarity: 'Humbling',
        Compatibility: 'All bad days'
      },
      review: '"Dropped my phone on day one and felt nothing. Revolutionary." — Ava Butterfingers'
    },
    {
      id: 'tangled-earphones',
      name: 'Tangled Earphones',
      category: 'gadgets',
      categoryLabel: 'Gadgets',
      price: 210,
      value: 165,
      rarity: 'common',
      rating: '9.3/10',
      badge: 'Pre-Knotted',
      tilt: 2.7,
      image: 'images/earphones.jpg',
      alt: 'Wired earphones factory-tangled into an unsolvable knot',
      shortDesc: 'Factory-tangled for authentic modern life.',
      longDesc: 'Tied by a Gordian Knot specialist in a dark pocket simulation chamber. Unplugging them only tightens the knot. Ideal for dramatically sighing on public transit.',
      specs: {
        Bluetooth: 'Absolutely not',
        KnotDensity: '14 loops/inch',
        AudioQuality: 'Left ear only, faint',
        UntangleTime: '45 minutes avg.'
      },
      review: '"I look so busy trying to fix them nobody asks for my seat." — Milo Commute'
    },
    {
      id: 'useless-charger',
      name: 'Charger That Charges Nothing',
      category: 'gadgets',
      categoryLabel: 'Gadgets',
      price: 330,
      value: 330,
      rarity: 'uncommon',
      rating: '9.8/10',
      badge: '0W Fast-Nothing',
      tilt: -2.2,
      image: 'images/charger.jpg',
      alt: 'Wall charger that delivers zero electrical power',
      shortDesc: 'Zero battery drain on your wallet\'s patience.',
      longDesc: 'Features a luminous LED indicator that glows reassuringly while delivering a strict 0.00 volts to your device. Encourages digital detox through pure betrayal.',
      specs: {
        Output: '0V / 0A / 0 Hope',
        CableLength: 'Too short to reach bed',
        LEDStatus: 'Deceptively cheerful',
        Port: 'USB-Why'
      },
      review: '"Plugged it in overnight and woke up at 2%. Very grounding." — Nora Offline'
    },
    {
      id: 'broken-alarm',
      name: 'Alarm Clock Glass Broken',
      category: 'home',
      categoryLabel: 'Home',
      price: 480,
      value: 480,
      rarity: 'uncommon',
      rating: '9.5/10',
      badge: 'Out of stock in all dimensions',
      tilt: 1.5,
      image: 'images/alarm-clock.jpg',
      alt: 'Stopped vintage alarm clock permanently displaying 4:17',
      shortDesc: 'Punctual, twice. Which is more than you.',
      longDesc: 'Frozen permanently at 4:17 with museum-grade Swiss stillness. Never ticks, never rings, never judges your snooze button addiction. Pure horizontal luxury.',
      specs: {
        Accuracy: '100% at 4:17 AM & PM',
        AlarmVolume: '0 dB (Pure Peace)',
        Batteries: 'Rejected on principle',
        Movement: 'Statuesque'
      },
      review: '"Missed three flights, gained inner serenity." — Victor Late'
    },
    {
      id: 'expired-motivation',
      name: 'The Pre-Torn Classic',
      category: 'stationery',
      categoryLabel: 'Stationery',
      price: 799,
      value: 250,
      rarity: 'uncommon',
      rating: '9.6/10',
      badge: 'Plot Already Torn',
      tilt: -2.9,
      image: 'images/torn-book.jpg',
      alt: 'Classic book with pages already torn out for suspense',
      shortDesc: 'Pages already ripped out for authentic suspense. The ending is your problem.',
      longDesc: 'A pre-distressed literary object with carefully removed pages and a provenance nobody can verify. Each missing chapter is an invitation to imagine the ending—and a premium reminder that the important parts were never included.',
      specs: {
        Pages: 'Selectively absent',
        Binding: 'Suspense-grade',
        Weight: 'Emotionally heavy',
        Ending: 'Your problem'
      },
      review: '"I reached the climax in two pages. The rest was apparently a separate purchase." — Jules Cliffhanger'
    },
    {
      id: 'wifi-nowhere',
      name: 'The Already-Finished Notebook',
      category: 'stationery',
      categoryLabel: 'Stationery',
      price: 599,
      value: 180,
      rarity: 'uncommon',
      rating: '9.8/10',
      badge: 'No Blank Pages',
      tilt: 2.3,
      image: 'images/full-notebook.jpg',
      alt: 'Notebook completely filled with writing and no blank pages remaining',
      shortDesc: 'Every page filled. Not a single blank line left. The opposite of an unfinished notebook, and just as useless to you.',
      longDesc: 'A completely filled archival notebook, closed forever on a final thought you did not write. There is no blank line for your contribution, no margin for correction, and no practical reason to own the entire finished life of a stranger.',
      specs: {
        Pages: 'All occupied',
        BlankLines: '0',
        Weight: 'Emotionally heavy',
        Completion: 'Irreversible'
      },
      review: '"I opened it to write a note. The notebook had already made all the points." — Bea Marginalia'
    }
  ];

  const GOLDEN_VOID = {
    id: 'golden-void',
    name: 'Golden ∅',
    categoryLabel: 'Mythic Artifact',
    price: 9999,
    value: 9999,
    rarity: 'legendary',
    isGoldenVoid: true,
    image: 'images/golden-void.jpg',
    alt: 'Ultra-rare Golden Void trophy symbolizing peak pointless wealth'
  };

  const RARITY_TIERS = [
    { key: 'common', label: 'Common', weight: 60, className: 'rarity-common' },
    { key: 'uncommon', label: 'Uncommon', weight: 25, className: 'rarity-uncommon' },
    { key: 'rare', label: 'Rare', weight: 12, className: 'rarity-rare' },
    { key: 'legendary', label: 'LEGENDARY', weight: 3, className: 'rarity-legendary' }
  ];

  // Global missing-photo fallback (handles Hero, Collection, Quick Look, Cart & clones)
  function showMissingPhotoPlaceholder(img) {
    if (!img || img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = 'true';
    img.hidden = true;
    const placeholder = img.parentElement?.querySelector('.photo-placeholder');
    if (placeholder) placeholder.hidden = false;
  }

  document.addEventListener(
    'error',
    (e) => {
      const target = e.target;
      if (target && target.tagName === 'IMG' && target.classList.contains('product-photo')) {
        showMissingPhotoPlaceholder(target);
      }
    },
    true
  );

  function verifyLoadedImages(root = document) {
    $$('img.product-photo', root).forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        showMissingPhotoPlaceholder(img);
      }
    });
  }

  function buildPhotoInnerMarkup(product, width = 400, height = 300, loading = 'lazy') {
    const invisibleImgClass = product.invisible ? ' is-invisible-photo' : '';
    return `
      <img
        class="product-photo${invisibleImgClass}"
        src="${product.image}"
        alt="${product.alt}"
        width="${width}"
        height="${height}"
        loading="${loading}"
      />
      <div class="photo-placeholder" hidden>Photo coming soon (it's useless anyway)</div>`;
  }

  /* ------------------------------------------------------------------------
     2. STATE & HELPERS
     ------------------------------------------------------------------------ */
  const state = {
    cart: [],
    activeFilter: 'all',
    dodgeCount: 0,
    dontClickSurrendered: false,
    wastedSeconds: 0,
    milestoneShown: 0,
    isTabHidden: false,
    carouselIndex: 0,
    carouselPaused: false,
    currentTheme: 'cream',
    openedMysteryItems: [],
    lastOrder: null,
    unboxQueue: [],
    unboxIndex: 0,
    unboxTimers: [],
    unboxRevealComplete: false
  };

  try {
    const savedOpened = sessionStorage.getItem('useless_company_opened_mystery');
    if (savedOpened) state.openedMysteryItems = JSON.parse(savedOpened);
    const savedOrder = sessionStorage.getItem('useless_company_last_order');
    if (savedOrder) state.lastOrder = JSON.parse(savedOrder);
  } catch (_) {
    // Ignore storage restriction errors
  }

  function persistSessionResults() {
    try {
      sessionStorage.setItem('useless_company_opened_mystery', JSON.stringify(state.openedMysteryItems));
      if (state.lastOrder) {
        sessionStorage.setItem('useless_company_last_order', JSON.stringify(state.lastOrder));
      }
    } catch (_) {
      // Ignore storage quota/privacy mode errors
    }
  }

  function secureRandomFloat() {
    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      return buf[0] / 4294967296;
    }
    return Math.random();
  }

  function trapFocus(modalEl, e) {
    if (e.key !== 'Tab' || !modalEl || modalEl.hidden) return;
    const focusable = $$(
      'button:not([disabled]):not([hidden]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      modalEl
    ).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function showToast(message, icon = '∅') {
    const container = $('#toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span aria-hidden="true">${icon}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function squishButton(btn) {
    if (!btn) return;
    btn.classList.add('is-squished');
    setTimeout(() => btn.classList.remove('is-squished'), 160);
  }

  /* ------------------------------------------------------------------------
     3. FAKE LOADER CURTAIN (< 3 seconds, skippable)
     ------------------------------------------------------------------------ */
  function initLoader() {
    const loader = $('#loader');
    const loaderText = $('#loader-text');
    const loaderBar = $('#loader-bar-fill');
    const skipBtn = $('#skip-loader-btn');
    if (!loader) return;

    if (prefersReducedMotion) {
      loader.classList.add('is-done');
      loader.hidden = true;
      return;
    }

    const stages = [
      { pct: 1, text: 'Loading nothing… 1%' },
      { pct: 47, text: 'Loading nothing… 47%' },
      { pct: 99, text: 'Loading nothing… 99%… still nothing…' },
      { pct: 100, text: 'Loading nothing… 100%' }
    ];

    let finished = false;
    const timers = [];

    const finishLoader = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      loader.classList.add('is-done');
      setTimeout(() => {
        loader.hidden = true;
      }, 600);
    };

    skipBtn?.addEventListener('click', () => {
      squishButton(skipBtn);
      finishLoader();
    });

    stages.forEach((stage, idx) => {
      const delay = idx === 0 ? 100 : idx === 1 ? 450 : idx === 2 ? 900 : 1350;
      timers.push(
        setTimeout(() => {
          if (finished) return;
          if (loaderText) loaderText.textContent = stage.text;
          if (loaderBar) loaderBar.style.width = `${stage.pct}%`;
        }, delay)
      );
    });

    timers.push(setTimeout(finishLoader, 1650));
  }

  /* ------------------------------------------------------------------------
     4. BACKGROUND CANVAS: "THE FLOATING PILE OF USELESS THINGS" + TRAIL
     ------------------------------------------------------------------------ */
  let triggerDoodleBounce = () => {};
  let pushCanvasTrail = () => {};
  let refreshScrollMetrics = () => {};

  function initBackgroundCanvas() {
    const canvas = $('#bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const DOODLE_TYPES = [
      'sock',
      'bottle',
      'notebook',
      'umbrella',
      'shoelace',
      'button',
      'phone',
      'plane',
      'void',
      'cloud'
    ];
    const TONES = ['#FF6B4A', '#FFC83D', '#7FD8B6', '#B9A7F5', '#1F1B3A'];

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobileViewport = () => window.innerWidth < 768;
    const getTargetCount = () => (isMobileViewport() ? 16 : 24);

    const mouse = { x: -9999, y: -9999 };
    let scrollVelocity = 0;
    let lastScrollY = window.scrollY;
    let rafId = null;

    const doodles = [];
    const trailParticles = [];

    function createDoodle(index) {
      return {
        type: DOODLE_TYPES[index % DOODLE_TYPES.length],
        color: TONES[index % TONES.length],
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        repelVx: 0,
        repelVy: 0,
        bounceOffset: 0,
        bounceVel: 0,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.008,
        size: isMobileViewport() ? 18 + Math.random() * 10 : 22 + Math.random() * 14,
        opacity: 0.16 + Math.random() * 0.14,
        sillyState: null, // 'sneeze' or 'umbrella-fail'
        sillyTimer: 0
      };
    }

    function populateDoodles() {
      const target = getTargetCount();
      doodles.length = 0;
      for (let i = 0; i < target; i++) {
        doodles.push(createDoodle(i));
      }
    }

    populateDoodles();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (Math.abs(doodles.length - getTargetCount()) > 3) {
        populateDoodles();
      }
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('scroll', () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-28, Math.min(28, scrollVelocity + delta * 0.18));
    }, { passive: true });

    triggerDoodleBounce = () => {
      doodles.forEach((d) => {
        d.bounceVel = -(4 + Math.random() * 3.5);
      });
    };

    pushCanvasTrail = (x, y) => {
      if (trailParticles.length > 14) trailParticles.shift();
      trailParticles.push({
        x,
        y,
        isVoid: Math.random() > 0.42,
        life: 1,
        rot: (Math.random() - 0.5) * 0.5
      });
    };

    // Every ~20s trigger a silly event on one doodle
    setInterval(() => {
      if (document.hidden || prefersReducedMotion || !doodles.length) return;
      const socks = doodles.filter((d) => d.type === 'sock');
      const umbrellas = doodles.filter((d) => d.type === 'umbrella');
      const pickUmbrella = umbrellas.length && Math.random() > 0.5;
      const target = pickUmbrella
        ? umbrellas[Math.floor(Math.random() * umbrellas.length)]
        : socks[Math.floor(Math.random() * socks.length)] || doodles[0];

      if (target) {
        target.sillyState = pickUmbrella ? 'umbrella-fail' : 'sneeze';
        target.sillyTimer = 110;
      }
    }, 20000);

    function drawDoodleShape(d) {
      const s = d.size;
      ctx.save();
      ctx.translate(d.x, d.y + d.bounceOffset);
      const scrollTilt = Math.max(-0.45, Math.min(0.45, scrollVelocity * 0.015));
      ctx.rotate(d.angle + scrollTilt);
      ctx.globalAlpha = d.opacity;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#1F1B3A';
      ctx.fillStyle = d.color;

      switch (d.type) {
        case 'sock': {
          ctx.beginPath();
          ctx.moveTo(-s * 0.3, -s * 0.55);
          ctx.lineTo(s * 0.15, -s * 0.55);
          ctx.lineTo(s * 0.15, s * 0.1);
          ctx.quadraticCurveTo(s * 0.55, s * 0.2, s * 0.5, s * 0.48);
          ctx.quadraticCurveTo(s * 0.2, s * 0.6, -s * 0.25, s * 0.42);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          if (d.sillyState === 'sneeze') {
            ctx.font = 'bold 11px "Space Mono", monospace';
            ctx.fillStyle = '#1F1B3A';
            ctx.fillText('achoo!', s * 0.45, -s * 0.35);
          }
          break;
        }
        case 'bottle': {
          ctx.beginPath();
          ctx.roundRect(-s * 0.3, -s * 0.3, s * 0.6, s * 0.78, 7);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FFC83D';
          ctx.beginPath();
          ctx.roundRect(-s * 0.16, -s * 0.55, s * 0.32, s * 0.25, 4);
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'notebook': {
          ctx.beginPath();
          ctx.roundRect(-s * 0.38, -s * 0.48, s * 0.76, s * 0.96, 6);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-s * 0.2, -s * 0.48);
          ctx.lineTo(-s * 0.2, s * 0.48);
          ctx.stroke();
          break;
        }
        case 'umbrella': {
          ctx.save();
          if (d.sillyState === 'umbrella-fail') {
            ctx.scale(1, -0.85);
          }
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.52, Math.PI, 0);
          ctx.closePath();
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.52);
          ctx.lineTo(0, s * 0.48);
          ctx.arc(-s * 0.14, s * 0.48, s * 0.14, 0, Math.PI);
          ctx.stroke();
          ctx.restore();
          break;
        }
        case 'shoelace': {
          ctx.beginPath();
          ctx.moveTo(-s * 0.55, -s * 0.2);
          ctx.bezierCurveTo(-s * 0.1, -s * 0.65, s * 0.15, s * 0.55, s * 0.55, s * 0.15);
          ctx.stroke();
          break;
        }
        case 'button': {
          ctx.beginPath();
          ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1F1B3A';
          [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(([bx, by]) => {
            ctx.beginPath();
            ctx.arc(bx * 0.45, by * 0.45, 1.8, 0, Math.PI * 2);
            ctx.fill();
          });
          break;
        }
        case 'phone': {
          ctx.beginPath();
          ctx.roundRect(-s * 0.3, -s * 0.52, s * 0.6, s * 1.04, 6);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(-s * 0.12, -s * 0.25);
          ctx.lineTo(s * 0.1, 0);
          ctx.lineTo(-s * 0.1, s * 0.24);
          ctx.stroke();
          break;
        }
        case 'plane': {
          ctx.beginPath();
          ctx.moveTo(-s * 0.5, -s * 0.25);
          ctx.lineTo(s * 0.55, 0);
          ctx.lineTo(-s * 0.5, s * 0.32);
          ctx.lineTo(-s * 0.25, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'void': {
          const r = s * 0.36;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.moveTo(-r * 1.1, r * 1.1);
          ctx.lineTo(r * 1.1, -r * 1.1);
          ctx.stroke();
          break;
        }
        case 'cloud':
        default: {
          ctx.beginPath();
          ctx.arc(-s * 0.22, s * 0.05, s * 0.25, 0, Math.PI * 2);
          ctx.arc(0, -s * 0.1, s * 0.3, 0, Math.PI * 2);
          ctx.arc(s * 0.25, s * 0.05, s * 0.23, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.stroke();
          break;
        }
      }
      ctx.restore();
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      const scrollBoost = scrollVelocity * 0.4;
      scrollVelocity *= 0.9;
      const repelRadius = 130;
      const repelRadiusSq = repelRadius * repelRadius;

      for (const d of doodles) {
        if (!prefersReducedMotion) {
          // Shy cursor repulsion (squared-distance early exit)
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < repelRadiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 0.85;
            d.repelVx += (dx / dist) * force;
            d.repelVy += (dy / dist) * force;
          }

          d.repelVx *= 0.92;
          d.repelVy *= 0.92;

          // Silly periodic behavior
          if (d.sillyTimer > 0) {
            d.sillyTimer -= 1;
            if (d.sillyState === 'sneeze') {
              d.x += 7.5;
              d.y -= 2.5;
            }
            if (d.sillyTimer === 0) {
              if (d.sillyState === 'sneeze') {
                d.x = -d.size;
                d.y = Math.random() * height;
              }
              d.sillyState = null;
            }
          }

          d.x += d.vx + d.repelVx;
          d.y += d.vy + d.repelVy - scrollBoost;
          d.angle += d.vAngle + scrollBoost * 0.002;

          // Happy bounce physics (on tab return)
          if (d.bounceOffset !== 0 || d.bounceVel !== 0) {
            d.bounceOffset += d.bounceVel;
            d.bounceVel += 0.45;
            if (d.bounceOffset > 0) {
              d.bounceOffset = 0;
              d.bounceVel = 0;
            }
          }

          // Wrap edges
          const pad = d.size * 2;
          if (d.x < -pad) d.x = width + pad;
          if (d.x > width + pad) d.x = -pad;
          if (d.y < -pad) d.y = height + pad;
          if (d.y > height + pad) d.y = -pad;
        }

        drawDoodleShape(d);
      }

      // Draw & decay cursor trail particles directly on canvas (zero DOM overhead)
      if (trailParticles.length) {
        ctx.save();
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#1F1B3A';
        ctx.fillStyle = '#1F1B3A';
        ctx.font = 'bold 11px "Space Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = trailParticles.length - 1; i >= 0; i--) {
          const p = trailParticles[i];
          p.life -= 0.045;
          p.y -= 0.85;
          if (p.life <= 0) {
            trailParticles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.life * 0.65;
          if (p.isVoid) {
            ctx.beginPath();
            ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
            ctx.moveTo(-5.5, 5.5);
            ctx.lineTo(5.5, -5.5);
            ctx.stroke();
          } else {
            ctx.fillText('zzz', 0, 0);
          }
          ctx.restore();
        }
        ctx.restore();
      }

      if (!prefersReducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!prefersReducedMotion && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. SECTION-BASED BACKGROUND TINT MORPHING
     ------------------------------------------------------------------------ */
  function initSectionThemeMorph() {
    const sections = $$('[data-bg-theme]');
    if (!sections.length) return;

    const THEME_MAP = {
      cream: 'var(--tint-cream)',
      mint: 'var(--tint-mint)',
      lilac: 'var(--tint-lilac)'
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const theme = entry.target.getAttribute('data-bg-theme');
            if (theme && THEME_MAP[theme]) {
              document.body.style.backgroundColor = THEME_MAP[theme];
              state.currentTheme = theme;
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     6. DESKTOP "NOTHING CURSOR" + TRAIL & MOBILE TAP RIPPLES
     ------------------------------------------------------------------------ */
  function initCursorAndRipples() {
    const rippleLayer = $('#tap-ripple-layer');

    // Touch / click tap ripples everywhere
    document.addEventListener('pointerdown', (e) => {
      if (!rippleLayer || prefersReducedMotion) return;
      const ripple = document.createElement('span');
      ripple.className = 'tap-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      rippleLayer.appendChild(ripple);
      setTimeout(() => ripple.remove(), 580);
    }, { passive: true });

    if (isTouchDevice || prefersReducedMotion) return;

    const cursorEl = $('#custom-cursor');
    const bubbleEl = $('#cursor-bubble');
    if (!cursorEl || !bubbleEl) return;

    document.body.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastTrailTime = 0;
    let lastHoverTarget = null;
    let cursorRaf = null;

    function tickCursor() {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.28;
      currentY += dy * 0.28;
      cursorEl.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        cursorRaf = requestAnimationFrame(tickCursor);
      } else {
        currentX = targetX;
        currentY = targetY;
        cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        cursorRaf = null;
      }
    }

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!cursorRaf && !document.hidden) {
        cursorRaf = requestAnimationFrame(tickCursor);
      }

      if (e.target !== lastHoverTarget) {
        lastHoverTarget = e.target;
        const hovered = e.target.closest('[data-cursor], .product-card, button, a');
        if (hovered) {
          cursorEl.classList.add('is-hovering');
          if (hovered.dataset.cursor) {
            bubbleEl.textContent = hovered.dataset.cursor;
          } else if (hovered.classList.contains('product-card')) {
            bubbleEl.textContent = "you don't need this";
          } else if (hovered.tagName === 'BUTTON') {
            bubbleEl.textContent = 'do it';
          } else if (hovered.tagName === 'A') {
            bubbleEl.textContent = 'why though?';
          }
        } else {
          cursorEl.classList.remove('is-hovering');
          bubbleEl.textContent = 'you (unnecessarily)';
        }
      }

      const now = performance.now();
      if (now - lastTrailTime > 85) {
        lastTrailTime = now;
        pushCanvasTrail(e.clientX, e.clientY);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     7. HERO LETTER WIGGLE & "DON'T CLICK" DODGING EASTER EGG
     ------------------------------------------------------------------------ */
  function initHeroInteractions() {
    const titleEl = $('#hero-title');
    if (titleEl) {
      const text = titleEl.textContent.trim();
      titleEl.innerHTML = text
        .split(' ')
        .map((word) => {
          const letters = Array.from(word)
            .map((ch) => `<span class="hero-letter">${ch}</span>`)
            .join('');
          return `<span class="hero-word">${letters}</span>`;
        })
        .join(' ');

      // Touch-friendly jump on tap
      titleEl.addEventListener('pointerdown', (e) => {
        const letter = e.target.closest('.hero-letter');
        if (!letter) return;
        letter.classList.add('is-jumping');
        setTimeout(() => letter.classList.remove('is-jumping'), 320);
      });
    }

    const dontClickBtn = $('#dont-click-btn');
    if (!dontClickBtn) return;

    const dodgeOffsets = [
      { x: 95, y: -34, label: 'Whoa, easy!' },
      { x: -75, y: 42, label: 'I said DON\'T!' },
      { x: 110, y: 36, label: 'Last warning…' }
    ];

    const performDodge = () => {
      if (state.dontClickSurrendered) return;
      if (state.dodgeCount < 3) {
        const step = dodgeOffsets[state.dodgeCount];
        // Constrain dodge on narrow mobile screens
        const scale = window.innerWidth < 520 ? 0.55 : 1;
        dontClickBtn.style.transform = `translate(${step.x * scale}px, ${step.y * scale}px)`;
        dontClickBtn.textContent = step.label;
        state.dodgeCount += 1;
        return true;
      }
      return false;
    };

    const surrender = () => {
      state.dontClickSurrendered = true;
      dontClickBtn.style.transform = 'translate(0, 0)';
      dontClickBtn.textContent = 'Fine. Nothing happens.';
      dontClickBtn.style.backgroundColor = 'var(--lilac)';
      showToast('You clicked it. Literally nothing happened.', '🎉');
      const rect = dontClickBtn.getBoundingClientRect();
      spawnMiniVoidConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };

    if (!isTouchDevice) {
      dontClickBtn.addEventListener('mouseenter', () => {
        if (!state.dontClickSurrendered && state.dodgeCount < 3) {
          performDodge();
        }
      });
    }

    dontClickBtn.addEventListener('click', () => {
      squishButton(dontClickBtn);
      if (state.dontClickSurrendered) {
        showToast('Still nothing. Truly committed to the bit.', '∅');
        return;
      }
      if (state.dodgeCount < 3) {
        performDodge();
      } else {
        surrender();
      }
    });
  }

  function spawnMiniVoidConfetti(originX, originY) {
    const layer = $('#tap-ripple-layer');
    if (!layer || prefersReducedMotion) return;
    for (let i = 0; i < 16; i++) {
      const el = document.createElement('span');
      el.textContent = i % 3 === 0 ? '✦' : '∅';
      el.style.position = 'fixed';
      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.fontFamily = 'var(--font-mono)';
      el.style.fontWeight = '700';
      el.style.fontSize = `${14 + Math.random() * 8}px`;
      el.style.color = ['#FF6B4A', '#FFC83D', '#7FD8B6', '#1F1B3A'][i % 4];
      el.style.pointerEvents = 'none';
      const angle = (Math.PI * 2 * i) / 16;
      const dist = 45 + Math.random() * 65;
      el.style.transition = 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease';
      layer.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) rotate(${Math.random() * 180}deg)`;
        el.style.opacity = '0';
      });
      setTimeout(() => el.remove(), 750);
    }
  }

  /* ------------------------------------------------------------------------
     8. PRODUCT GRID RENDERING, FILTERS, 3D TILT & QUICK LOOK MODAL
     ------------------------------------------------------------------------ */
  function renderProducts(filter = 'all') {
    const grid = $('#product-grid');
    if (!grid) return;

    const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

    const renderProductCard = (p) => {
      const badgesMarkup = p.isMystery
        ? `<div class="mystery-badges">
               <span class="product-badge badge-tomato">${p.badge}</span>
               <span class="product-badge badge-mint">${p.secondaryBadge}</span>
             </div>`
        : p.isSignature
          ? `<div class="signature-badges">
                 <span class="product-badge signature-badge">Signature Collection</span>
                 <span class="product-badge">${p.badge}</span>
               </div>`
          : `<span class="product-badge">${p.badge}</span>`;

      const questionOverlay = p.isMystery
        ? `<div class="mystery-q-overlay" aria-hidden="true"><span>?</span></div>`
        : '';

      return `
      <article class="product-card${p.isMystery ? ' product-card-mystery' : ''}" data-product-id="${p.id}" data-cursor="${p.isMystery ? 'feeling lucky?' : "you don't need this"}">
        <div class="product-card-top" style="--sticker-tilt: ${p.tilt}deg;">
          ${badgesMarkup}
          <span class="sticker-price">₹${p.price}</span>
          <div class="photo-frame product-sticker-frame${p.invisible ? ' is-invisible-frame' : ''}">
            ${buildPhotoInnerMarkup(p, 400, 300)}
            ${questionOverlay}
          </div>
        </div>
        <div class="product-meta-row">
          <span>${p.categoryLabel}</span>
          <span class="uselessness-rating" title="Certified Uselessness Rating">∅ ${p.rating}</span>
        </div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.shortDesc}</p>
        <div class="product-actions">
          <button class="btn btn-secondary btn-sm js-quick-look" type="button" data-id="${p.id}" data-cursor="why though?">
            Quick Look
          </button>
          <button class="btn btn-primary btn-sm js-add-cart" type="button" data-id="${p.id}" data-cursor="do it">
            Add to Cart
          </button>
        </div>
      </article>`;
    };

    if (filter === 'all') {
      const signatureProducts = list.filter((p) => p.isSignature);
      const moreProducts = list.filter((p) => !p.isSignature && !p.isMystery);
      const mysteryProducts = list.filter((p) => p.isMystery);
      grid.innerHTML = `
        <h3 class="product-grid-heading signature-group-heading">Signature Collection</h3>
        ${signatureProducts.map(renderProductCard).join('')}
        <h3 class="product-grid-heading more-group-heading">More Useless Things</h3>
        ${moreProducts.map(renderProductCard).join('')}
        ${mysteryProducts.map(renderProductCard).join('')}`;
    } else {
      grid.innerHTML = list.map(renderProductCard).join('');
    }

    verifyLoadedImages(grid);
    attachProductCardInteractions();

    if (!prefersReducedMotion && window.gsap) {
      gsap.from('#product-grid .product-card', {
        y: -28,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'bounce.out',
        clearProps: 'transform,opacity'
      });
    }
  }

  function attachProductCardInteractions() {
    // 3D Tilt on Desktop (rAF-throttled for zero lag)
    if (!isTouchDevice && !prefersReducedMotion) {
      $$('.product-card').forEach((card) => {
        let tiltRaf = null;
        card.addEventListener('mousemove', (e) => {
          if (tiltRaf) return;
          const clientX = e.clientX;
          const clientY = e.clientY;
          tiltRaf = requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = (clientX - rect.left) / rect.width - 0.5;
            const y = (clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
            tiltRaf = null;
          });
        });
        card.addEventListener('mouseleave', () => {
          if (tiltRaf) {
            cancelAnimationFrame(tiltRaf);
            tiltRaf = null;
          }
          card.style.transform = '';
        });
      });
    }

    // Quick Look buttons
    $$('.js-quick-look').forEach((btn) => {
      btn.addEventListener('click', () => {
        squishButton(btn);
        openQuickLook(btn.dataset.id);
      });
    });

    // Add to Cart buttons
    $$('.js-add-cart').forEach((btn) => {
      btn.addEventListener('click', () => {
        squishButton(btn);
        const card = btn.closest('.product-card');
        const photoFrame = card?.querySelector('.product-sticker-frame');
        addToCart(btn.dataset.id, photoFrame || btn);
      });
    });
  }

  function initFilters() {
    const chips = $$('.filter-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        squishButton(chip);
        chips.forEach((c) => {
          c.classList.remove('is-active');
          c.setAttribute('aria-selected', 'false');
        });
        chip.classList.add('is-active');
        chip.setAttribute('aria-selected', 'true');
        state.activeFilter = chip.dataset.filter;
        renderProducts(state.activeFilter);
        refreshScrollMetrics();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
  }

  // Quick Look Modal
  let lastFocusedEl = null;

  function openQuickLook(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    const modal = $('#quicklook-modal');
    if (!product || !modal) return;

    lastFocusedEl = document.activeElement;
    const qlBadge = $('#ql-badge');
    qlBadge.textContent = product.isSignature ? 'Signature Collection' : product.badge;
    qlBadge.classList.toggle('signature-badge', Boolean(product.isSignature));
    const qlMedia = $('#ql-media');
    if (qlMedia) {
      qlMedia.classList.toggle('is-invisible-frame', Boolean(product.invisible));
      const qOverlay = product.isMystery
        ? '<div class="mystery-q-overlay" aria-hidden="true"><span>?</span></div>'
        : '';
      qlMedia.innerHTML = buildPhotoInnerMarkup(product, 600, 450) + qOverlay;
      verifyLoadedImages(qlMedia);
    }
    $('#ql-price').textContent = `₹${product.price}`;
    $('#ql-category').textContent = product.categoryLabel;
    $('#ql-title').textContent = product.name;
    $('#ql-long-desc').textContent = product.longDesc;
    const whyNeed = $('#ql-why-need');
    whyNeed.hidden = !product.isSignature;
    whyNeed.textContent = product.isSignature ? product.whyYouNeed : '';
    $('#ql-review').textContent = product.review;
    $('#ql-specs').hidden = Boolean(product.isMystery);
    $('#ql-review-box').hidden = Boolean(product.isMystery);

    const specsList = $('#ql-specs-list');
    specsList.innerHTML = Object.entries(product.specs || {})
      .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
      .join('');

    const addBtn = $('#ql-add-btn');
    addBtn.onclick = () => {
      squishButton(addBtn);
      addToCart(product.id, qlMedia || addBtn);
      closeQuickLook();
    };

    modal.hidden = false;
    $('#ql-close-btn')?.focus();
  }

  function closeQuickLook() {
    const modal = $('#quicklook-modal');
    if (modal) modal.hidden = true;
    lastFocusedEl?.focus();
  }

  /* ------------------------------------------------------------------------
     9. CART SYSTEM, FLYING CLONE & CHECKOUT MODAL + CONFETTI
     ------------------------------------------------------------------------ */
  const ADD_TOASTS = [
    'Excellent decision. Unnecessary, but excellent.',
    'Added! Your financial advisor just sighed.',
    'Bold choice. Zero utility secured.',
    'In the bag. Your future self is confused.'
  ];

  function flyToCart(sourceEl) {
    const cartBtn = $('#cart-toggle-btn');
    if (!sourceEl || !cartBtn || prefersReducedMotion) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = cartBtn.getBoundingClientRect();

    const clone = document.createElement('div');
    clone.className = 'flying-clone photo-frame';
    clone.style.left = `${srcRect.left}px`;
    clone.style.top = `${srcRect.top}px`;
    clone.style.width = `${Math.min(Math.max(srcRect.width, 72), 110)}px`;
    clone.style.margin = '0';
    clone.style.boxShadow = '4px 4px 0 var(--ink)';

    const sourceImg = sourceEl.querySelector('img.product-photo');
    if (sourceImg && !sourceImg.hidden && !sourceImg.dataset.fallbackApplied) {
      const clonedImg = sourceImg.cloneNode(true);
      clone.appendChild(clonedImg);
    } else {
      clone.innerHTML = '<div class="photo-placeholder">Photo coming soon (it\'s useless anyway)</div>';
    }
    const qOverlay = sourceEl.querySelector('.mystery-q-overlay');
    if (qOverlay) {
      clone.appendChild(qOverlay.cloneNode(true));
    }

    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      const dx = dstRect.left - srcRect.left;
      const dy = dstRect.top - srcRect.top;
      clone.style.transform = `translate(${dx}px, ${dy}px) scale(0.25) rotate(20deg)`;
      clone.style.opacity = '0.2';
    });

    setTimeout(() => clone.remove(), 680);
  }

  function addToCart(productId, flySourceEl) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...product, qty: 1 });
    }

    flyToCart(flySourceEl);
    updateCartUI();

    const cartBtn = $('#cart-toggle-btn');
    cartBtn?.classList.remove('is-bumped');
    void cartBtn?.offsetWidth;
    cartBtn?.classList.add('is-bumped');

    const msg = product.isMystery
      ? 'Excellent decision. Unknown, but excellent.'
      : ADD_TOASTS[Math.floor(Math.random() * ADD_TOASTS.length)];
    showToast(msg, product.isMystery ? '🎁' : '🛍️');
  }

  function updateCartUI() {
    const countEl = $('#cart-count');
    const itemsEl = $('#cart-items');
    const totalEl = $('#cart-total');

    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const totalCost = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (countEl) countEl.textContent = String(totalQty);
    if (totalEl) totalEl.textContent = `₹${totalCost.toLocaleString()}`;

    if (!itemsEl) return;
    if (state.cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="cart-empty">
          <p><strong>Your cart is full of nothing.</strong></p>
          <p>Which is technically on-brand, yet deeply underwhelming.</p>
        </div>`;
      return;
    }

    itemsEl.innerHTML = state.cart
      .map((item) => {
        if (item.isMystery) {
          return `
      <div class="cart-item-row">
        <div class="cart-item-thumb photo-frame cart-mystery-thumb" aria-hidden="true">?</div>
        <div class="cart-item-info">
          <strong>Mystery Box ×${item.qty} – ₹${item.price} each</strong>
          <span>Contents: classified (₹${item.price * item.qty})</span>
        </div>
        <div class="cart-qty-controls">
          <button class="qty-btn js-qty-dec" type="button" data-id="${item.id}" aria-label="Decrease quantity of Mystery Box">−</button>
          <button class="qty-btn js-qty-inc" type="button" data-id="${item.id}" aria-label="Increase quantity of Mystery Box">+</button>
        </div>
      </div>`;
        }
        return `
      <div class="cart-item-row">
        <div class="cart-item-thumb photo-frame${item.invisible ? ' is-invisible-frame' : ''}">
          ${buildPhotoInnerMarkup(item, 120, 90)}
        </div>
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>₹${item.price} × ${item.qty}</span>
        </div>
        <div class="cart-qty-controls">
          <button class="qty-btn js-qty-dec" type="button" data-id="${item.id}" aria-label="Decrease quantity of ${item.name}">−</button>
          <button class="qty-btn js-qty-inc" type="button" data-id="${item.id}" aria-label="Increase quantity of ${item.name}">+</button>
        </div>
      </div>`;
      })
      .join('');

    verifyLoadedImages(itemsEl);

    $$('.js-qty-dec', itemsEl).forEach((btn) => {
      btn.addEventListener('click', () => changeCartQty(btn.dataset.id, -1));
    });
    $$('.js-qty-inc', itemsEl).forEach((btn) => {
      btn.addEventListener('click', () => changeCartQty(btn.dataset.id, 1));
    });
  }

  function changeCartQty(productId, delta) {
    const idx = state.cart.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    updateCartUI();
  }

  function openCartDrawer() {
    lastFocusedEl = document.activeElement;
    $('#cart-backdrop').hidden = false;
    $('#cart-drawer').hidden = false;
    $('#cart-close-btn')?.focus();
  }

  function closeCartDrawer() {
    $('#cart-backdrop').hidden = true;
    $('#cart-drawer').hidden = true;
    lastFocusedEl?.focus();
  }

  function generateCertificateNumber() {
    const num = Math.floor(1000 + secureRandomFloat() * 9000);
    return `UC-2026-${num}`;
  }

  function rollMysteryBoxItem() {
    const roll = secureRandomFloat() * 100;
    let tier = RARITY_TIERS[0];
    if (roll >= 97) tier = RARITY_TIERS[3];
    else if (roll >= 85) tier = RARITY_TIERS[2];
    else if (roll >= 60) tier = RARITY_TIERS[1];

    const pool = PRODUCTS.filter((p) => !p.isMystery && p.rarity === tier.key);
    if (tier.key === 'legendary') pool.push(GOLDEN_VOID);

    const chosen = pool[Math.floor(secureRandomFloat() * pool.length)] || PRODUCTS[1];
    return {
      id: chosen.id,
      name: chosen.name,
      image: chosen.image,
      alt: chosen.alt,
      invisible: Boolean(chosen.invisible),
      isGoldenVoid: Boolean(chosen.isGoldenVoid),
      value: chosen.value,
      rarityKey: tier.key,
      rarityLabel: tier.label,
      rarityClass: tier.className
    };
  }

  function openCheckoutModal(customSingleItemName = null) {
    const modal = $('#checkout-modal');
    const msgEl = $('#checkout-message');
    const receiptEl = $('#checkout-receipt');
    const primaryBtn = $('#checkout-primary-btn');
    if (!modal || !msgEl || !receiptEl) return;

    closeCartDrawer();
    lastFocusedEl = document.activeElement;

    let summaryLabel = '1× Pure Nothing';
    let receiptLines = [
      'USELESS COMPANY · ATELIER DU RIEN',
      '--------------------------------',
      '1x Pure Nothing (Complimentary)   ₹0',
      '--------------------------------',
      'SUBTOTAL:                         ₹0',
      'DELIVERY:                      NEVER',
      'REFUNDS:                        WHY?'
    ];

    let mysteryCount = 0;
    let totalCost = 0;
    const regularItems = [];

    if (!customSingleItemName && state.cart.length > 0) {
      const first = state.cart[0];
      const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
      totalCost = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
      summaryLabel =
        state.cart.length === 1
          ? `${first.qty}× ${first.name}`
          : `${totalQty}× Questionable Items (incl. ${first.name})`;

      receiptLines = [
        'USELESS COMPANY · ATELIER DU RIEN',
        '--------------------------------',
        ...state.cart.map((i) => `${i.qty}x ${i.name.slice(0, 22).padEnd(23)} ₹${i.price * i.qty}`),
        '--------------------------------',
        `TOTAL REGRET:                ₹${totalCost.toLocaleString()}`,
        'DELIVERY:                      NEVER',
        'REFUNDS:                        WHY?'
      ];

      state.cart.forEach((item) => {
        if (item.isMystery) {
          mysteryCount += item.qty;
        } else {
          regularItems.push({
            name: item.name,
            qty: item.qty,
            price: item.price,
            rarity: null,
            image: item.image,
            alt: item.alt,
            invisible: Boolean(item.invisible)
          });
        }
      });

      state.cart = [];
      updateCartUI();
    } else if (customSingleItemName) {
      summaryLabel = customSingleItemName;
      regularItems.push({
        name: customSingleItemName,
        qty: 1,
        price: 0,
        rarity: null,
        image: '',
        alt: ''
      });
    }

    // Mystery contents are decided ONLY at checkout time
    const rolledResults = [];
    for (let i = 0; i < mysteryCount; i++) {
      rolledResults.push(rollMysteryBoxItem());
    }

    if (rolledResults.length) {
      state.openedMysteryItems.push(...rolledResults);
    }

    state.lastOrder = {
      regularItems,
      mysteryResults: rolledResults,
      totalPaid: totalCost,
      timestamp: new Date().toLocaleString(),
      certNumber: generateCertificateNumber()
    };
    persistSessionResults();

    msgEl.textContent = `Your order of ${summaryLabel} is confirmed. Delivery: Never. Refunds: Why?`;
    receiptEl.textContent = receiptLines.join('\n');

    if (primaryBtn) {
      if (rolledResults.length > 0) {
        primaryBtn.textContent = `Unbox Mystery Box (${rolledResults.length}) →`;
        primaryBtn.onclick = () => {
          closeCheckoutModal(false);
          startUnboxingSequence(rolledResults);
        };
      } else {
        primaryBtn.textContent = 'Get My Certificate 📜';
        primaryBtn.onclick = () => {
          closeCheckoutModal(false);
          openCertificateModal();
        };
      }
    }

    modal.hidden = false;
    (primaryBtn || $('#checkout-done-btn'))?.focus();
    launchCheckoutConfetti();
  }

  function closeCheckoutModal(restoreFocus = true) {
    const modal = $('#checkout-modal');
    if (modal) modal.hidden = true;
    if (restoreFocus) lastFocusedEl?.focus();
  }

  /* ------------------------------------------------------------------------
     9B. MYSTERY BOX UNBOXING SEQUENCE & PRIZE REVEAL
     ------------------------------------------------------------------------ */
  function clearUnboxTimers() {
    state.unboxTimers.forEach(clearTimeout);
    state.unboxTimers = [];
  }

  function startUnboxingSequence(results) {
    if (!results || !results.length) return;
    state.unboxQueue = results;
    state.unboxIndex = 0;
    $('#unbox-summary').hidden = true;
    runSingleBoxReveal();
  }

  function buildSlotMediaMarkup(item) {
    if (item.isGoldenVoid) {
      return '<div class="golden-void-box" aria-hidden="true">∅</div>';
    }
    return buildPhotoInnerMarkup(item, 200, 150);
  }

  function runSingleBoxReveal() {
    const modal = $('#unboxing-modal');
    const crate = $('#unbox-crate');
    const burst = $('#unbox-burst');
    const slotMachine = $('#slot-machine');
    const slotTrack = $('#slot-track');
    const prizeCard = $('#prize-card');
    const summaryEl = $('#unbox-summary');
    const skipBtn = $('#unbox-skip-btn');
    const closeBtn = $('#unbox-close-btn');
    const progressEl = $('#unbox-progress');
    const titleEl = $('#unbox-title');
    const stageEl = $('#unbox-stage');

    if (!modal) return;
    clearUnboxTimers();

    const total = state.unboxQueue.length;
    const winner = state.unboxQueue[state.unboxIndex];
    state.unboxRevealComplete = false;

    modal.hidden = false;
    summaryEl.hidden = true;
    prizeCard.hidden = true;
    stageEl.hidden = false;
    slotMachine.hidden = true;
    skipBtn.hidden = true;
    closeBtn.hidden = true;

    crate.className = 'unbox-crate';
    prizeCard.classList.remove('is-reduced-motion-reveal');
    burst.innerHTML = '';
    if (progressEl) progressEl.textContent = `BOX ${state.unboxIndex + 1} OF ${total}`;
    if (titleEl) titleEl.textContent = 'Unsealing Your Questionable Fate…';

    // Build slot-machine strip ending on winner at index 14
    const decoyPool = [...PRODUCTS.filter((p) => !p.isMystery), GOLDEN_VOID];
    const stripItems = [];
    for (let i = 0; i < 18; i++) {
      if (i === 14) {
        stripItems.push(winner);
      } else {
        stripItems.push(decoyPool[Math.floor(secureRandomFloat() * decoyPool.length)]);
      }
    }

    slotTrack.style.transition = 'none';
    slotTrack.style.transform = 'translateX(0px)';
    slotTrack.innerHTML = stripItems
      .map(
        (item, idx) => `
      <div class="slot-item${idx === 14 ? ' js-slot-winner' : ''}">
        <div class="photo-frame${item.invisible ? ' is-invisible-frame' : ''}">
          ${buildSlotMediaMarkup(item)}
        </div>
        <span class="slot-item-name">${item.name}</span>
      </div>`
      )
      .join('');
    verifyLoadedImages(slotTrack);

    const finalizePrize = () => {
      clearUnboxTimers();
      state.unboxRevealComplete = true;
      skipBtn.hidden = true;
      closeBtn.hidden = false;
      stageEl.hidden = true;
      prizeCard.hidden = false;
      if (titleEl) titleEl.textContent = 'Behold Your New Burden';

      const rarityEl = $('#prize-rarity');
      const photoWrap = $('#prize-photo-wrap');
      const nameEl = $('#prize-name');
      const valueEl = $('#prize-value');
      const verdictEl = $('#prize-verdict');

      prizeCard.classList.toggle('is-reduced-motion-reveal', prefersReducedMotion);
      if (rarityEl) {
        rarityEl.textContent = winner.rarityLabel;
        rarityEl.className = `rarity-ribbon ${winner.rarityClass}`;
      }

      if (photoWrap) {
        photoWrap.className = `photo-frame prize-photo-wrap${winner.invisible ? ' is-invisible-frame' : ''}`;
        if (winner.isGoldenVoid) {
          photoWrap.innerHTML = '<div class="golden-void-box">∅</div>';
        } else {
          photoWrap.innerHTML = buildPhotoInnerMarkup(winner, 400, 300);
          verifyLoadedImages(photoWrap);
        }
      }

      if (nameEl) nameEl.textContent = winner.name;
      if (valueEl) valueEl.textContent = `Est. Value: ₹${winner.value.toLocaleString()}`;

      if (verdictEl) {
        if (winner.rarityKey === 'legendary') {
          const flash = $('#legendary-flash');
          if (flash && !prefersReducedMotion) {
            flash.classList.remove('is-flashing');
            void flash.offsetWidth;
            flash.classList.add('is-flashing');
          }
          launchCheckoutConfetti();
          verdictEl.textContent = `LEGENDARY! You won ₹${(winner.value - MYSTERY_BOX_PRICE).toLocaleString()} of uselessness. The universe pitied you.`;
        } else if (winner.value < MYSTERY_BOX_PRICE) {
          verdictEl.textContent = `You lost ₹${MYSTERY_BOX_PRICE - winner.value}. Painfully on brand.`;
        } else {
          verdictEl.textContent = `You won ₹${(winner.value - MYSTERY_BOX_PRICE).toLocaleString()} of uselessness. Luck, not skill.`;
        }
      }

      const nextBtn = $('#prize-next-btn');
      const keepBtn = $('#prize-keep-btn');
      const anotherBtn = $('#prize-another-btn');
      const certBtn = $('#prize-cert-btn');

      if (nextBtn) {
        if (state.unboxIndex < total - 1) {
          nextBtn.hidden = false;
          nextBtn.textContent = `Open Next Box (${state.unboxIndex + 2} of ${total}) →`;
          nextBtn.onclick = () => {
            state.unboxIndex += 1;
            runSingleBoxReveal();
          };
        } else if (total > 1) {
          nextBtn.hidden = false;
          nextBtn.textContent = `View Multi-Box Summary (${total}) →`;
          nextBtn.onclick = showMultiBoxSummary;
        } else {
          nextBtn.hidden = true;
        }
      }

      keepBtn.onclick = closeUnboxingModal;
      anotherBtn.onclick = openAnotherMysteryBox;
      certBtn.onclick = () => {
        closeUnboxingModal(false);
        openCertificateModal();
      };

      (nextBtn && !nextBtn.hidden ? nextBtn : certBtn)?.focus();
    };

    if (prefersReducedMotion) {
      finalizePrize();
      return;
    }

    skipBtn.onclick = finalizePrize;

    // 0s: Soft shake
    crate.classList.add('is-shaking-soft');
    // 0.8s: Hard shake
    state.unboxTimers.push(
      setTimeout(() => {
        crate.classList.remove('is-shaking-soft');
        crate.classList.add('is-shaking-hard');
      }, 800)
    );
    // 1.45s: Lid flies open + confetti bits burst
    state.unboxTimers.push(
      setTimeout(() => {
        crate.classList.remove('is-shaking-hard');
        crate.classList.add('is-opened');
        for (let i = 0; i < 18; i++) {
          const bit = document.createElement('span');
          bit.className = 'burst-bit';
          bit.textContent = i % 2 === 0 ? '∅' : '▪';
          bit.style.color = ['#FF6B4A', '#FFC83D', '#7FD8B6', '#B9A7F5'][i % 4];
          burst.appendChild(bit);
          const angle = -Math.PI + (Math.PI * i) / 17;
          const dist = 60 + secureRandomFloat() * 70;
          requestAnimationFrame(() => {
            bit.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 20}px) rotate(${i * 35}deg)`;
            bit.style.opacity = '0';
          });
        }
      }, 1450)
    );
    // 1.5s: Enable Skip button
    state.unboxTimers.push(
      setTimeout(() => {
        skipBtn.hidden = false;
      }, 1500)
    );
    // 1.7s: Slot machine rolls & lands on index 14
    state.unboxTimers.push(
      setTimeout(() => {
        slotMachine.hidden = false;
        const viewportWidth = slotMachine.querySelector('.slot-viewport')?.clientWidth || 320;
        const cardStep = 144; // 132px width + 12px gap
        const targetOffset = 14 * cardStep - viewportWidth / 2 + 66;
        requestAnimationFrame(() => {
          slotTrack.style.transition = 'transform 1.95s cubic-bezier(0.12, 0.82, 0.16, 1)';
          slotTrack.style.transform = `translateX(-${Math.max(0, targetOffset)}px)`;
        });
      }, 1700)
    );
    // 3.65s: Highlight winner slot
    state.unboxTimers.push(
      setTimeout(() => {
        slotTrack.querySelector('.js-slot-winner')?.classList.add('is-winner');
      }, 3650)
    );
    // 4.0s: Zoom into Prize Card
    state.unboxTimers.push(setTimeout(finalizePrize, 4000));
  }

  function showMultiBoxSummary() {
    const prizeCard = $('#prize-card');
    const summaryEl = $('#unbox-summary');
    const listEl = $('#summary-list');
    const totalsEl = $('#summary-totals');
    const titleEl = $('#unbox-title');

    if (prizeCard) prizeCard.hidden = true;
    if (summaryEl) summaryEl.hidden = false;
    if (titleEl) titleEl.textContent = 'All Boxes Unsealed!';

    const results = state.unboxQueue;
    const paidTotal = results.length * MYSTERY_BOX_PRICE;
    const valueTotal = results.reduce((s, r) => s + r.value, 0);

    if (listEl) {
      listEl.innerHTML = results
        .map(
          (r, i) => `
        <div class="summary-row">
          <span>#${i + 1} · ${r.name} <span class="rarity-ribbon ${r.rarityClass}">${r.rarityLabel}</span></span>
          <strong>₹${r.value.toLocaleString()}</strong>
        </div>`
        )
        .join('');
    }

    if (totalsEl) {
      const diff = valueTotal - paidTotal;
      totalsEl.textContent =
        diff >= 0
          ? `Paid: ₹${paidTotal.toLocaleString()} · Est. Value: ₹${valueTotal.toLocaleString()} (Net Luck: +₹${diff.toLocaleString()})`
          : `Paid: ₹${paidTotal.toLocaleString()} · Est. Value: ₹${valueTotal.toLocaleString()} (Net Loss: ₹${Math.abs(diff).toLocaleString()})`;
    }

    $('#summary-another-btn').onclick = openAnotherMysteryBox;
    $('#summary-cert-btn').onclick = () => {
      closeUnboxingModal(false);
      openCertificateModal();
    };
    $('#summary-close-btn').onclick = closeUnboxingModal;
    $('#summary-cert-btn')?.focus();
  }

  function openAnotherMysteryBox() {
    closeUnboxingModal(false);
    const box = PRODUCTS.find((p) => p.isMystery);
    if (!box) return;
    state.cart.push({ ...box, qty: 1 });
    updateCartUI();
    openCheckoutModal();
  }

  function closeUnboxingModal(restoreFocus = true) {
    if (!state.unboxRevealComplete) return;
    clearUnboxTimers();
    const modal = $('#unboxing-modal');
    if (modal) modal.hidden = true;
    if (restoreFocus) lastFocusedEl?.focus();
  }

  /* ------------------------------------------------------------------------
     9C. CERTIFICATE OF OFFICIAL USELESSNESS + PNG / PDF DOWNLOAD
     ------------------------------------------------------------------------ */
  function scaleCertificatePreview() {
    const shell = $('.cert-preview-shell');
    const scaler = $('#cert-preview-scaler');
    if (!shell || !scaler) return;
    const available = Math.max(240, shell.clientWidth);
    const scale = Math.min(1, available / 1120);
    scaler.style.transform = `scale(${scale.toFixed(4)})`;
    scaler.style.marginLeft = `${Math.max(0, (available - 1120 * scale) / 2)}px`;
    shell.style.height = `${Math.round(792 * scale)}px`;
  }

  let certificatePreviewObserver = null;

  function computeUselessnessScore(order) {
    if (!order) return { score: 87, roast: 'A modest investment in doing absolutely nothing.' };
    const itemCount =
      order.regularItems.reduce((s, i) => s + i.qty, 0) + order.mysteryResults.length;
    const rarityBoost = order.mysteryResults.reduce((s, r) => {
      if (r.rarityKey === 'legendary') return s + 12;
      if (r.rarityKey === 'rare') return s + 7;
      if (r.rarityKey === 'uncommon') return s + 4;
      return s + 2;
    }, 0);
    const score = Math.min(100, 74 + itemCount * 4 + rarityBoost);

    let roast = 'Your wallet sighed, yet your shelf gained zero function.';
    if (score >= 98) roast = 'Hall of Fame fiscal irrelevance. Truly inspiring.';
    else if (score >= 90) roast = 'Certified high-roller in pure, unfiltered nonsense.';
    else if (order.totalPaid === 0) roast = 'Spent ₹0 and still achieved elite unproductivity.';
    return { score, roast };
  }

  function validateCertificateName() {
    const input = $('#cert-name-input');
    const errEl = $('#cert-name-error');
    if (!input) return { valid: true, name: 'Valued Waster of Money' };

    const trimmed = input.value.trim();
    if (trimmed.length < 1 || trimmed.length > 30) {
      if (errEl) {
        errEl.textContent = 'Please enter 1 to 30 characters for the certificate.';
        errEl.hidden = false;
      }
      return { valid: false, name: '' };
    }
    if (errEl) errEl.hidden = true;
    return { valid: true, name: trimmed };
  }

  function openCertificateModal() {
    const modal = $('#certificate-modal');
    if (!modal) return;
    lastFocusedEl = document.activeElement;

    const order = state.lastOrder || {
      regularItems: [{ name: 'Pure Nothing (Complimentary)', qty: 1, price: 0 }],
      mysteryResults: state.openedMysteryItems.slice(-3),
      totalPaid: 0,
      timestamp: new Date().toLocaleString(),
      certNumber: generateCertificateNumber()
    };

    const itemsListEl = $('#cert-items-list');
    if (itemsListEl) {
      const entries = [];
      order.regularItems.forEach((i) => {
        entries.push({
          name: `${i.qty}× ${i.name} (₹${(i.price * i.qty).toLocaleString()})`,
          image: i.image,
          alt: i.alt,
          invisible: i.invisible
        });
      });
      order.mysteryResults.forEach((r) => {
        entries.push({
          name: `1× ${r.name} [${r.rarityLabel} Mystery · Est. ₹${r.value.toLocaleString()}]`,
          image: r.image,
          alt: r.alt,
          invisible: r.invisible
        });
      });
      if (!entries.length) {
        entries.push({ name: '1× Pure Nothing (Complimentary)', image: '', alt: '' });
      }
      itemsListEl.innerHTML = entries
        .map((entry) => {
          const item = entry.image
            ? {
                image: entry.image,
                alt: entry.alt || entry.name,
                invisible: Boolean(entry.invisible)
              }
            : null;
          const thumbnail = item
            ? `<span class="cert-item-thumb photo-frame${item.invisible ? ' is-invisible-frame' : ''}">${buildPhotoInnerMarkup(item, 96, 72, 'eager')}</span>`
            : '<span class="cert-item-thumb cert-item-empty" aria-hidden="true">∅</span>';
          return `<li class="cert-item">${thumbnail}<span class="cert-item-name">${entry.name}</span></li>`;
        })
        .join('');
      verifyLoadedImages(itemsListEl);
    }

    const { score, roast } = computeUselessnessScore(order);
    $('#cert-score').textContent = `${score}/100`;
    $('#cert-roast').textContent = `"${roast}"`;
    $('#cert-total-paid').textContent = `₹${order.totalPaid.toLocaleString()}`;
    $('#cert-datetime').textContent = order.timestamp;
    $('#cert-number').textContent = order.certNumber;
    $('#cert-export-status').textContent = '';

    const input = $('#cert-name-input');
    const recipient = $('#cert-recipient-name');
    if (input && recipient) {
      const { valid, name } = validateCertificateName();
      recipient.textContent = valid ? name : 'Valued Waster of Money';
    }

    modal.hidden = false;
    const previewShell = $('.cert-preview-shell');
    if (previewShell && window.ResizeObserver && !certificatePreviewObserver) {
      certificatePreviewObserver = new ResizeObserver(scaleCertificatePreview);
      certificatePreviewObserver.observe(previewShell);
    }
    scaleCertificatePreview();
    requestAnimationFrame(scaleCertificatePreview);
    input?.focus();
  }

  function closeCertificateModal() {
    const modal = $('#certificate-modal');
    if (modal) modal.hidden = true;
    lastFocusedEl?.focus();
  }

  async function exportCertificate(format) {
    const { valid, name } = validateCertificateName();
    const statusEl = $('#cert-export-status');
    if (!valid) {
      $('#cert-name-input')?.focus();
      return;
    }

    if (typeof window.html2canvas !== 'function') {
      if (statusEl) statusEl.textContent = 'Export library unavailable. Check your connection and try again.';
      return;
    }
    if (format === 'pdf' && (!window.jspdf || !window.jspdf.jsPDF)) {
      if (statusEl) statusEl.textContent = 'PDF library unavailable. Try Download PNG instead.';
      return;
    }

    if (statusEl) statusEl.textContent = `Rendering ${format.toUpperCase()}…`;

    const safeName = name.replace(/[^a-z0-9_-]+/gi, '-').replace(/^-|-$/g, '') || 'Collector';
    const sourceNode = $('#certificate-export-node');
    if (!sourceNode) {
      if (statusEl) statusEl.textContent = 'Certificate preview unavailable. Please close and reopen it.';
      return;
    }

    // Render full-size 1120x792 off-screen clone so mobile scaling never shrinks export
    const sandbox = document.createElement('div');
    sandbox.style.position = 'fixed';
    sandbox.style.left = '-99999px';
    sandbox.style.top = '0';
    sandbox.style.width = '1120px';
    sandbox.style.height = '792px';
    sandbox.style.zIndex = '-1';
    const clone = sourceNode.cloneNode(true);
    sandbox.appendChild(clone);
    document.body.appendChild(sandbox);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const images = $$('img.product-photo', clone);
      await Promise.all(
        images.map(
          (img) =>
            new Promise((resolve) => {
              if (img.complete) {
                if (img.naturalWidth === 0) showMissingPhotoPlaceholder(img);
                resolve();
                return;
              }
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener(
                'error',
                () => {
                  showMissingPhotoPlaceholder(img);
                  resolve();
                },
                { once: true }
              );
            })
        )
      );
      const canvas = await window.html2canvas(clone, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FFF4E0',
        width: 1120,
        height: 792
      });

      if (format === 'png') {
        const link = document.createElement('a');
        link.download = `UC-Certificate-${safeName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } else {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new window.jspdf.jsPDF({
          orientation: 'landscape',
          unit: 'mm',
          format: 'a4'
        });
        pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
        pdf.save(`UC-Certificate-${safeName}.pdf`);
      }

      if (statusEl) statusEl.textContent = '';
      showToast('Downloaded. Frame it. Or don\'t.', '📜');
    } catch (err) {
      console.error('Certificate export failed:', err);
      if (statusEl) statusEl.textContent = 'Could not generate file cleanly. Please try again.';
    } finally {
      sandbox.remove();
    }
  }

  function launchCheckoutConfetti() {
    const canvas = $('#confetti-canvas');
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = Array.from({ length: 65 }, (_, i) => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 140,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 10,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      char: ['∅', '🧦', '☂️', '✦', '📦'][i % 5],
      color: ['#FF6B4A', '#FFC83D', '#7FD8B6', '#B9A7F5', '#FFF4E0'][i % 5],
      size: 16 + Math.random() * 10,
      life: 110
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        if (p.life <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.rot += p.vRot;
        p.life -= 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life / 30);
        ctx.font = `bold ${p.size}px "Space Mono", sans-serif`;
        ctx.fillStyle = p.color;
        ctx.fillText(p.char, 0, 0);
        ctx.restore();
      }
      if (alive && !$('#checkout-modal').hidden) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     10. SCROLL ANIMATIONS, USEFULNESS METER & JOURNEY PAPER PLANE
     ------------------------------------------------------------------------ */
  function initScrollAndMeter() {
    // Usefulness Meter (cached maxScroll + compositor scaleX + rAF throttle)
    const meterPercent = $('#meter-percent');
    const pillPercent = $('#hud-pill-percent');
    const meterFill = $('#meter-fill');
    const meterStatus = $('#meter-status');
    const hudPanel = $('#hud-panel');
    const hudToggleBtn = $('#hud-toggle-btn');
    const hudCloseBtn = $('#hud-close-btn');

    const setHudOpen = (open) => {
      if (!hudPanel || !hudToggleBtn) return;
      hudPanel.hidden = !open;
      hudToggleBtn.setAttribute('aria-expanded', String(open));
    };

    hudToggleBtn?.addEventListener('click', () => {
      squishButton(hudToggleBtn);
      setHudOpen(hudPanel.hidden);
    });
    hudCloseBtn?.addEventListener('click', () => setHudOpen(false));
    document.addEventListener('click', (e) => {
      if (hudPanel && !hudPanel.hidden && !e.target.closest('.hud-widgets')) {
        setHudOpen(false);
      }
    });

    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let lastPct = -1;
    let lastStatus = '';
    let meterRaf = false;

    refreshScrollMetrics = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const updateMeter = () => {
      meterRaf = false;
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const scale = Math.max(0, 1 - progress);
      const pct = Math.round(scale * 100);

      if (meterFill) meterFill.style.transform = `scaleX(${scale.toFixed(4)})`;
      if (pct !== lastPct) {
        lastPct = pct;
        if (meterPercent) meterPercent.textContent = `${pct}%`;
        if (pillPercent) pillPercent.textContent = `${pct}%`;

        let status = '0% — Congratulations, fully useless.';
        if (pct > 75) status = 'Still productive…';
        else if (pct > 45) status = 'Questionable choices…';
        else if (pct > 12) status = 'Wasting time nicely';
        else if (pct > 0) status = 'Peak uselessness';

        if (status !== lastStatus) {
          lastStatus = status;
          if (meterStatus) meterStatus.textContent = status;
        }
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!meterRaf) {
          meterRaf = true;
          requestAnimationFrame(updateMeter);
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      refreshScrollMetrics();
      updateMeter();
    });
    window.addEventListener('load', () => {
      refreshScrollMetrics();
      updateMeter();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
    updateMeter();

    if (prefersReducedMotion) return;
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // Distinct silly section reveals (fastScrollEnd keeps rapid scrolling clean)
    $$('.reveal-drop').forEach((el) => {
      gsap.from(el, {
        y: -32,
        opacity: 0,
        duration: 0.5,
        ease: 'bounce.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true, fastScrollEnd: true }
      });
    });

    $$('.reveal-pop').forEach((el) => {
      gsap.from(el, {
        scale: 0.88,
        opacity: 0,
        duration: 0.45,
        ease: 'back.out(1.6)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true, fastScrollEnd: true }
      });
    });

    $$('.reveal-slide').forEach((el) => {
      gsap.from(el, {
        x: -36,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true, fastScrollEnd: true }
      });
    });

    // Travelling Paper Plane along SVG Path in "How It Works"
    const track = $('#journey-track');
    const plane = $('#journey-plane');
    if (track && plane) {
      const totalLen = track.getTotalLength();
      const obj = { progress: 0 };
      gsap.to(obj, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#how-it-works',
          start: 'top 70%',
          end: 'bottom 55%',
          scrub: 0.6
        },
        onUpdate: () => {
          const pt = track.getPointAtLength(obj.progress * totalLen);
          const nextPt = track.getPointAtLength(Math.min(totalLen, obj.progress * totalLen + 2));
          const angle = Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * (180 / Math.PI);
          plane.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
        }
      });
    }

    // Animated Count-up Stat Cards
    $$('[data-count-target]').forEach((el) => {
      const target = parseFloat(el.dataset.countTarget);
      const decimals = parseInt(el.dataset.countDecimals || '0', 10);
      const suffix = el.dataset.countSuffix || '';
      const counter = { val: target === 0 ? 18 : 0 };

      gsap.to(counter, {
        val: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        onUpdate: () => {
          el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. WASTED TIME COUNTER & TAB VISIBILITY HIJINKS
     ------------------------------------------------------------------------ */
  function initTimerAndTabVisibility() {
    const secEl = $('#wasted-seconds');
    const pillSecEl = $('#hud-pill-seconds');
    const milestoneEl = $('#timer-milestone');

    setInterval(() => {
      if (document.hidden) return;
      state.wastedSeconds += 1;
      if (secEl) secEl.textContent = String(state.wastedSeconds);
      if (pillSecEl) pillSecEl.textContent = String(state.wastedSeconds);

      if (milestoneEl) {
        if (state.wastedSeconds === 30) {
          milestoneEl.textContent = '30s: Mildly concerning.';
          milestoneEl.hidden = false;
        } else if (state.wastedSeconds === 60) {
          milestoneEl.textContent = '60s: Peak artisanal loafing.';
          milestoneEl.hidden = false;
        } else if (state.wastedSeconds === 120) {
          milestoneEl.textContent = 'Your boss would be proud of us.';
          milestoneEl.hidden = false;
        }
      }
    }, 1000);

    // Tab Visibility Title & Favicon Swap
    const defaultTitle = document.title;
    const faviconEl = $('#dynamic-favicon');
    const happyFavicon =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='28' fill='%23FFC83D' stroke='%231F1B3A' stroke-width='5'/%3E%3Ccircle cx='22' cy='26' r='3.5' fill='%231F1B3A'/%3E%3Ccircle cx='42' cy='26' r='3.5' fill='%231F1B3A'/%3E%3Cpath d='M20 39 Q32 49 44 39' fill='none' stroke='%231F1B3A' stroke-width='4.5' stroke-linecap='round'/%3E%3C/svg%3E";
    const sadFavicon =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='28' fill='%23B9A7F5' stroke='%231F1B3A' stroke-width='5'/%3E%3Ccircle cx='22' cy='26' r='3.5' fill='%231F1B3A'/%3E%3Ccircle cx='42' cy='26' r='3.5' fill='%231F1B3A'/%3E%3Cpath d='M20 45 Q32 35 44 45' fill='none' stroke='%231F1B3A' stroke-width='4.5' stroke-linecap='round'/%3E%3C/svg%3E";

    const awayTitles = [
      'Come back… USELESS COMPANY is doing nothing 🥺',
      "Your USELESS COMPANY cart misses you (it's empty)",
      'Psst. USELESS COMPANY is still useless.'
    ];
    let awayInterval = null;
    let awayIdx = 0;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        state.isTabHidden = true;
        if (faviconEl) faviconEl.href = sadFavicon;
        document.title = awayTitles[0];
        awayInterval = setInterval(() => {
          awayIdx = (awayIdx + 1) % awayTitles.length;
          document.title = awayTitles[awayIdx];
        }, 2200);
      } else {
        if (awayInterval) clearInterval(awayInterval);
        awayInterval = null;
        document.title = defaultTitle;
        if (faviconEl) faviconEl.href = happyFavicon;
        if (state.isTabHidden) {
          state.isTabHidden = false;
          showToast('Welcome back! You missed absolutely nothing.', '👋');
          triggerDoodleBounce();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. REVIEWS CAROUSEL, FAQ ACCORDION, NEWSLETTER, NAV & FOOTER ROCKET
     ------------------------------------------------------------------------ */
  function initCarousel() {
    const track = $('#carousel-track');
    const shell = $('#reviews-carousel');
    const dotsContainer = $('#carousel-dots');
    const prevBtn = $('#carousel-prev');
    const nextBtn = $('#carousel-next');
    if (!track || !dotsContainer) return;

    const cards = $$('.review-card', track);
    const getVisibleCount = () => (window.innerWidth >= 768 ? 2 : 1);
    const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

    function buildDots() {
      const count = getMaxIndex() + 1;
      dotsContainer.innerHTML = Array.from({ length: count }, (_, i) =>
        `<button class="carousel-dot ${i === state.carouselIndex ? 'is-active' : ''}" type="button" role="tab" aria-label="Go to slide ${i + 1}" data-idx="${i}"></button>`
      ).join('');
      $$('.carousel-dot', dotsContainer).forEach((dot) => {
        dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.idx, 10)));
      });
    }

    function goToSlide(idx) {
      const max = getMaxIndex();
      state.carouselIndex = idx < 0 ? max : idx > max ? 0 : idx;
      const cardWidth = cards[0]?.getBoundingClientRect().width || 300;
      const gap = 20;
      track.style.transform = `translateX(-${state.carouselIndex * (cardWidth + gap)}px)`;
      $$('.carousel-dot', dotsContainer).forEach((d, i) => {
        d.classList.toggle('is-active', i === state.carouselIndex);
      });
    }

    prevBtn?.addEventListener('click', () => {
      squishButton(prevBtn);
      goToSlide(state.carouselIndex - 1);
    });
    nextBtn?.addEventListener('click', () => {
      squishButton(nextBtn);
      goToSlide(state.carouselIndex + 1);
    });

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goToSlide(state.carouselIndex + (diff > 0 ? 1 : -1));
      }
    }, { passive: true });

    shell?.addEventListener('mouseenter', () => { state.carouselPaused = true; });
    shell?.addEventListener('mouseleave', () => { state.carouselPaused = false; });

    window.addEventListener('resize', () => {
      buildDots();
      goToSlide(Math.min(state.carouselIndex, getMaxIndex()));
    });

    buildDots();
    setInterval(() => {
      if (!state.carouselPaused && !document.hidden && !prefersReducedMotion) {
        goToSlide(state.carouselIndex + 1);
      }
    }, 4500);
  }

  function initFAQ() {
    $$('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const answer = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(!expanded));
        if (answer) answer.hidden = expanded;
      });
    });
  }

  function initNewsletter() {
    const form = $('#newsletter-form');
    const input = $('#newsletter-email');
    const feedback = $('#newsletter-feedback');
    if (!form || !input || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

      if (!valid) {
        feedback.className = 'newsletter-feedback is-error';
        feedback.textContent = 'Please enter a valid email so we can ignore it properly.';
        input.focus();
        return;
      }

      feedback.className = 'newsletter-feedback is-success';
      feedback.textContent = `Confirmed for ${val}. Expect pure, uninterrupted silence every Sunday.`;
      showToast('Subscribed to absolutely nothing.', '📬');
      form.reset();
    });
  }

  function initNavigationAndModals() {
    // Mobile Menu
    const menuBtn = $('#mobile-menu-btn');
    const mobileMenu = $('#mobile-menu');
    const toggleMenu = (forceOpen = null) => {
      if (!menuBtn || !mobileMenu) return;
      const isOpen = forceOpen !== null ? forceOpen : mobileMenu.hidden;
      mobileMenu.hidden = !isOpen;
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    };

    menuBtn?.addEventListener('click', () => toggleMenu());
    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    // Cart Drawer & Buy Nothing CTA
    $('#cart-toggle-btn')?.addEventListener('click', openCartDrawer);
    $('#cart-close-btn')?.addEventListener('click', closeCartDrawer);
    $('#cart-backdrop')?.addEventListener('click', closeCartDrawer);
    $('#checkout-btn')?.addEventListener('click', () => {
      if (state.cart.length === 0) {
        openCheckoutModal('1× Pure Nothing (Emergency Bag)');
      } else {
        openCheckoutModal();
      }
    });

    $('#buy-nothing-btn')?.addEventListener('click', () => {
      squishButton($('#buy-nothing-btn'));
      openCheckoutModal('1× Pure Nothing (Complimentary)');
    });
    $('#mobile-buy-nothing')?.addEventListener('click', () => {
      toggleMenu(false);
      openCheckoutModal('1× Pure Nothing (Complimentary)');
    });

    // Modal closes + ESC
    $('#ql-close-btn')?.addEventListener('click', closeQuickLook);
    $('#quicklook-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'quicklook-modal') closeQuickLook();
    });

    $('#checkout-close-btn')?.addEventListener('click', () => closeCheckoutModal(true));
    $('#checkout-done-btn')?.addEventListener('click', () => closeCheckoutModal(true));
    $('#checkout-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'checkout-modal') closeCheckoutModal(true);
    });

    $('#unbox-close-btn')?.addEventListener('click', () => closeUnboxingModal(true));
    $('#unboxing-modal')?.addEventListener('keydown', (e) => trapFocus($('#unboxing-modal'), e));

    $('#cert-close-btn')?.addEventListener('click', closeCertificateModal);
    $('#cert-done-btn')?.addEventListener('click', closeCertificateModal);
    $('#certificate-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'certificate-modal') closeCertificateModal();
    });
    $('#certificate-modal')?.addEventListener('keydown', (e) => trapFocus($('#certificate-modal'), e));

    $('#cert-name-input')?.addEventListener('input', () => {
      const { valid, name } = validateCertificateName();
      if (valid && $('#cert-recipient-name')) {
        $('#cert-recipient-name').textContent = name;
      }
    });

    $('#download-png-btn')?.addEventListener('click', () => {
      squishButton($('#download-png-btn'));
      exportCertificate('png');
    });
    $('#download-pdf-btn')?.addEventListener('click', () => {
      squishButton($('#download-pdf-btn'));
      exportCertificate('pdf');
    });

    window.addEventListener('resize', () => {
      if ($('#certificate-modal') && !$('#certificate-modal').hidden) {
        requestAnimationFrame(scaleCertificatePreview);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#certificate-modal') && !$('#certificate-modal').hidden) {
          closeCertificateModal();
          return;
        }
        if ($('#unboxing-modal') && !$('#unboxing-modal').hidden) {
          if (state.unboxRevealComplete) closeUnboxingModal(true);
          return;
        }
        if (!$('#quicklook-modal').hidden) closeQuickLook();
        if (!$('#checkout-modal').hidden) closeCheckoutModal(true);
        if (!$('#cart-drawer').hidden) closeCartDrawer();
        if ($('#hud-panel') && !$('#hud-panel').hidden) {
          $('#hud-panel').hidden = true;
          $('#hud-toggle-btn')?.setAttribute('aria-expanded', 'false');
        }
        if (mobileMenu && !mobileMenu.hidden) toggleMenu(false);
      }
    });

    // Rocket Paper Plane Back to Top
    const backTopBtn = $('#back-to-top-btn');
    backTopBtn?.addEventListener('click', () => {
      squishButton(backTopBtn);
      backTopBtn.classList.add('is-launching');
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => backTopBtn.classList.remove('is-launching'), 700);
    });
  }

  /* ------------------------------------------------------------------------
     13. BOOTSTRAP APPLICATION
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initBackgroundCanvas();
    initSectionThemeMorph();
    initCursorAndRipples();
    initHeroInteractions();
    renderProducts('all');
    verifyLoadedImages(document);
    initFilters();
    updateCartUI();
    initScrollAndMeter();
    initTimerAndTabVisibility();
    initCarousel();
    initFAQ();
    initNewsletter();
    initNavigationAndModals();
  });
})();
