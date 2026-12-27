/* ==========================================================================
   RANA SOHEL — PERSONAL GROWTH MARKETING PORTFOLIO
   Vanilla JavaScript | Data Modules, Subtle Scroll Fade-In & Count-Up Engine
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Enable progressive fade-in styling only when JS is running
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('is-ready');
  }

  /* ------------------------------------------------------------------------
     1. STRUCTURED PORTFOLIO DATA (Grounded Strictly in Profile & Brief)
     ------------------------------------------------------------------------ */
  const EXPERTISE_CATEGORIES = [
    {
      title: 'Growth & Business Strategy',
      span: 'span-5',
      tags: [
        'Growth Marketing',
        'Go-to-Market Strategy',
        'Business Development',
        'Lead Generation',
        'Revenue Growth Strategy'
      ]
    },
    {
      title: 'Performance Marketing',
      span: 'span-7',
      tags: [
        'Meta Ads',
        'Google Ads',
        'Programmatic Advertising',
        'Campaign Management',
        'Paid Media Optimization'
      ]
    },
    {
      title: 'SEO & Content',
      span: 'span-4',
      tags: [
        'Search Engine Optimization',
        'Content Marketing',
        'Social Media Marketing',
        'Organic Growth'
      ]
    },
    {
      title: 'Analytics & Optimization',
      span: 'span-4',
      tags: [
        'Google Analytics',
        'Conversion Rate Optimization',
        'A/B Testing',
        'Marketing Performance Reporting'
      ]
    },
    {
      title: 'Leadership',
      span: 'span-4',
      tags: [
        'Team Leadership',
        'Project Management',
        'Agile Workflows',
        'Cross-functional Collaboration'
      ]
    }
  ];

  const EXPERIENCE_DATA = [
    {
      company: 'YoSuite',
      role: 'Deputy Manager',
      dates: 'September 2026 – Present',
      location: 'Dhaka, Bangladesh',
      current: true,
      category: 'leadership',
      defaultOpen: true,
      bullets: [
        'Leading overall marketing strategy, sales growth, and lead generation initiatives to drive business growth and market expansion.',
        'Developing and executing data-driven marketing strategies across paid advertising, SEO, content marketing, social media, and performance marketing.',
        'Overseeing lead generation and acquisition strategies, identifying new business opportunities, and optimizing campaigns to attract qualified prospects.',
        'Managing sales and marketing alignment to improve lead quality, conversion rates, and overall revenue growth.',
        'Planning and executing go-to-market strategies, campaign development, audience targeting, and brand positioning.',
        'Monitoring marketing performance, analyzing business metrics, and implementing growth strategies to achieve business objectives.'
      ]
    },
    {
      company: 'Roxnor',
      role: 'Deputy Manager, Digital Marketing',
      dates: 'June 2025 – Present',
      location: 'Bangladesh',
      current: true,
      category: 'leadership',
      defaultOpen: false,
      bullets: [],
      note: 'Concurrent role listed on LinkedIn profile.'
    },
    {
      company: 'XpeedStudio',
      role: 'Team Leader, Digital Marketing',
      dates: 'January 2024 – July 2025',
      location: 'Bangladesh',
      current: false,
      category: 'leadership',
      defaultOpen: true,
      bullets: [
        'Led digital marketing teams and managed project delivery across client campaigns.',
        'Managed project timelines, sprint planning, and agile workflows across marketing and development teams.',
        'Led daily stand-ups and coordinated cross-functional execution.',
        'Mentored team members to strengthen skills and performance outcomes.',
        'Improved workflows and project delivery efficiency.',
        'Delivered strategic performance reports and insights to senior management.'
      ]
    },
    {
      company: 'Thinking Scrape',
      role: 'Team Lead, Digital',
      dates: 'March 2023 – December 2023',
      location: '',
      current: false,
      category: 'growth',
      defaultOpen: false,
      bullets: [
        'Led eCommerce growth and marketing strategy.',
        'Managed $4,000 monthly advertising budgets across performance channels.',
        'Increased eCommerce sales by 50%.',
        'Improved conversion rates by 20% through journey and campaign optimization.',
        'Optimized customer acquisition campaigns for revenue growth.'
      ]
    },
    {
      company: 'MMart',
      role: 'Head of Business Management',
      dates: 'June 2022 – February 2023',
      location: '',
      current: false,
      category: 'leadership',
      defaultOpen: false,
      bullets: [
        'Led multi-channel marketing initiatives to grow awareness, traffic, and sales.',
        'Improved website conversion rates by 20% through landing page optimization and A/B testing.',
        'Increased eCommerce sales by 50%.',
        'Managed $4,000 monthly advertising budgets across Google Ads, Facebook Ads, and display networks.',
        'Increased organic search traffic by 20% through SEO best practices.',
        'Coordinated design, content, and development teams.'
      ]
    },
    {
      company: 'House 71 Marketing Agency',
      role: 'Project Lead',
      dates: 'June 2021 – May 2022',
      location: '',
      current: false,
      category: 'growth',
      defaultOpen: false,
      bullets: [
        'Managed performance marketing, social media, and influencer campaigns.',
        'Worked with 50+ brands to design and execute digital growth strategies.',
        'Helped clients achieve up to 50% sales growth.',
        'Coordinated designers, content creators, and marketing teams.'
      ]
    },
    {
      company: 'Pechas Game Studios',
      role: 'Marketing Manager',
      dates: 'February 2020 – May 2021',
      location: '',
      current: false,
      category: 'growth',
      defaultOpen: false,
      bullets: [
        'Led marketing strategy and brand positioning for gaming products.',
        'Partnered with ICT Ministry initiatives.',
        'Promoted Guli Danda and Word Rush across digital channels.',
        'Coordinated developers, designers, and animators on prototypes and creative assets.'
      ]
    },
    {
      company: 'Joy Technologies Limited',
      role: 'Assistant Manager',
      dates: 'May 2019 – February 2020',
      location: 'Bangladesh',
      current: false,
      category: 'growth',
      defaultOpen: false,
      bullets: [
        'Executed digital marketing and business development initiatives.',
        'Developed multi-channel marketing strategies.',
        'Delivered persuasive sales presentations to onboard clients.',
        'Created content strategies and campaign roadmaps.'
      ]
    },
    {
      company: 'PriyoShop',
      role: 'Business Development Executive',
      dates: 'October 2018 – May 2019',
      location: '',
      current: false,
      category: 'growth',
      defaultOpen: false,
      bullets: [
        'Managed brand partnerships and joint marketing collaborations.',
        'Executed performance marketing initiatives optimized for ROI.',
        'Managed strategic key accounts.',
        'Negotiated and closed B2B deals.'
      ]
    },
    {
      company: 'KOTRA Copenhagen',
      role: 'Project Coordinator',
      dates: 'July 2017 – August 2017',
      location: 'Commercial Section, Embassy of the Republic of Korea',
      current: false,
      category: 'growth',
      defaultOpen: false,
      bullets: [
        'Facilitated Korean and Bangladeshi business collaboration.',
        'Organized delegation programs and business networking events.',
        'Coordinated international partnerships.',
        'Helped establish 100+ business partnerships.'
      ]
    }
  ];

  const CERTIFICATIONS_DATA = [
    'Google Analytics Individual Qualification',
    'Claude 101 — Certificate of Completion',
    'Content Marketing for Social Media',
    'SEO Course for Beginners',
    'Google Ads Certifications'
  ];

  /* ------------------------------------------------------------------------
     2. RENDER REUSABLE SECTIONS
     ------------------------------------------------------------------------ */
  function renderExpertise() {
    const grid = document.getElementById('expertise-grid');
    if (!grid) return;

    grid.innerHTML = EXPERTISE_CATEGORIES.map((cat, i) => `
      <article class="bento-card expertise-card ${cat.span} reveal" style="--delay: ${Math.min(i * 65, 260)}ms;">
        <div class="expertise-head">
          <h3 class="expertise-title">${cat.title}</h3>
          <span class="expertise-count">${String(cat.tags.length).padStart(2, '0')} SKILLS</span>
        </div>
        <div class="tag-cloud">
          ${cat.tags.map((tag) => `<span class="skill-tag">${tag}</span>`).join('')}
        </div>
      </article>
    `).join('');
  }

  function renderCertifications() {
    const grid = document.getElementById('certifications-grid');
    if (!grid) return;

    grid.innerHTML = CERTIFICATIONS_DATA.map((title, i) => `
      <article class="bento-card cert-card ${i >= 3 ? 'cert-wide' : ''} reveal" style="--delay: ${Math.min(i * 60, 240)}ms;">
        <div class="cert-badge-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
        </div>
        <div>
          <span class="cert-index">CERT // ${String(i + 1).padStart(2, '0')}</span>
          <h3 class="cert-title">${title}</h3>
        </div>
      </article>
    `).join('');
  }

  function renderExperience(filter = 'all') {
    const list = document.getElementById('experience-list');
    if (!list) return;

    const items = EXPERIENCE_DATA.filter((item) => {
      if (filter === 'all') return true;
      return item.category === filter;
    });

    list.innerHTML = items.map((item, i) => {
      const hasBullets = item.bullets && item.bullets.length > 0;
      const isOpen = hasBullets && (filter !== 'all' ? i === 0 : item.defaultOpen);
      const panelId = `exp-panel-${i}`;

      return `
        <article class="bento-card exp-card ${item.current ? 'is-current' : ''} ${isOpen ? 'is-open' : ''} reveal" style="--delay: ${Math.min(i * 45, 225)}ms;">
          <span class="exp-node" aria-hidden="true"></span>
          <div class="exp-inner">
            ${hasBullets ? `
              <button
                type="button"
                class="exp-trigger"
                aria-expanded="${isOpen ? 'true' : 'false'}"
                aria-controls="${panelId}"
              >
                <div class="exp-meta-left">
                  <div class="exp-title-row">
                    <h3 class="exp-company">${item.company}</h3>
                    ${item.current ? '<span class="exp-current-badge">Current</span>' : ''}
                  </div>
                  <p class="exp-role">${item.role}</p>
                </div>
                <div class="exp-meta-right">
                  <span class="exp-date">${item.dates}</span>
                  <span class="exp-chevron" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </span>
                </div>
              </button>
              <div class="exp-panel" id="${panelId}">
                <div class="exp-panel-inner">
                  <ul class="exp-bullets">
                    ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
                  </ul>
                </div>
              </div>
            ` : `
              <div class="exp-trigger exp-trigger-static">
                <div class="exp-meta-left">
                  <div class="exp-title-row">
                    <h3 class="exp-company">${item.company}</h3>
                    ${item.current ? '<span class="exp-current-badge">Current</span>' : ''}
                  </div>
                  <p class="exp-role">${item.role}</p>
                </div>
                <div class="exp-meta-right">
                  <span class="exp-date">${item.dates}</span>
                </div>
              </div>
              ${item.note ? `<p class="exp-empty-note">${item.note}</p>` : ''}
            `}
          </div>
        </article>
      `;
    }).join('');

    bindExperienceAccordions();
    if (revealObserver) {
      observeReveals(list.querySelectorAll('.reveal'));
    }
    syncExpandAllButton();
  }

  function bindExperienceAccordions() {
    document.querySelectorAll('.exp-trigger[aria-controls]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.exp-card');
        const nextOpen = !card.classList.contains('is-open');
        card.classList.toggle('is-open', nextOpen);
        btn.setAttribute('aria-expanded', String(nextOpen));
        syncExpandAllButton();
      });
    });
  }

  function syncExpandAllButton() {
    const toggleBtn = document.getElementById('toggle-all-exp');
    if (!toggleBtn) return;
    const triggers = Array.from(document.querySelectorAll('.exp-trigger[aria-controls]'));
    const allOpen = triggers.length > 0 && triggers.every((t) => t.getAttribute('aria-expanded') === 'true');
    toggleBtn.textContent = allOpen ? 'Collapse All' : 'Expand All';
  }

  function initExperienceControls() {
    const filterGroup = document.getElementById('experience-filters');
    const toggleAllBtn = document.getElementById('toggle-all-exp');

    if (filterGroup) {
      filterGroup.querySelectorAll('.filter-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          filterGroup.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
          pill.classList.add('is-active');
          renderExperience(pill.dataset.filter);
        });
      });
    }

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const triggers = Array.from(document.querySelectorAll('.exp-trigger[aria-controls]'));
        const allOpen = triggers.every((t) => t.getAttribute('aria-expanded') === 'true');
        triggers.forEach((btn) => {
          const card = btn.closest('.exp-card');
          card.classList.toggle('is-open', !allOpen);
          btn.setAttribute('aria-expanded', String(!allOpen));
        });
        syncExpandAllButton();
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. SUBTLE SCROLL FADE-IN REVEAL ENGINE (One-Shot IntersectionObserver)
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function initRevealObserver() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => {
        el.classList.add('is-visible');
        triggerRingsInside(el);
      });
      return;
    }

    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        triggerRingsInside(entry.target);
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -36px 0px'
    });

    observeReveals(document.querySelectorAll('.reveal'));
  }

  function observeReveals(elements) {
    if (!elements || !elements.length) return;
    if (!revealObserver) {
      elements.forEach((el) => {
        el.classList.add('is-visible');
        triggerRingsInside(el);
      });
      return;
    }
    elements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  function triggerRingsInside(root) {
    const rings = root.matches('.draw-ring') ? [root] : root.querySelectorAll('.draw-ring');
    rings.forEach((circle) => {
      const percent = Number(circle.dataset.ringPercent || 0);
      const circumference = 2 * Math.PI * 48; // r = 48
      const offset = circumference * (1 - percent / 100);
      circle.style.strokeDashoffset = String(offset);
    });
  }

  /* ------------------------------------------------------------------------
     4. SMOOTH COUNT-UP NUMBER ANIMATION (easeOutQuart, Tabular Numerals)
     ------------------------------------------------------------------------ */
  function formatCount(value, el) {
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const target = Number(el.dataset.count || 0);
    const rounded = target >= 10 ? Math.round(value) : Math.round(value * 10) / 10;

    if (value >= target) {
      return `${prefix}${target}${suffix}`;
    }
    const display = target >= 10 ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
    return `${prefix}${display}${suffix}`;
  }

  function animateCounter(el) {
    const target = Number(el.dataset.count || 0);
    const duration = target >= 50 ? 1300 : 950;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuart — brisk start, smooth glide into final value
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;

      el.textContent = formatCount(current, el);

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = `${el.dataset.prefix || ''}${target}${el.dataset.suffix || ''}`;
      }
    }

    el.textContent = `${el.dataset.prefix || ''}0${el.dataset.suffix || ''}`;
    requestAnimationFrame(frame);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length || prefersReducedMotion || !('IntersectionObserver' in window)) {
      return;
    }

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.35
    });

    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. NAVIGATION: SCROLL SPY, HEADER ELEVATION & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    // Header elevation on scroll
    window.addEventListener('scroll', () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      }
    }, { passive: true });

    // Mobile drawer toggle
    function closeDrawer() {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      mobileDrawer.hidden = true;
    }

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
        mobileDrawer.hidden = isOpen;
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileDrawer.hidden) {
          closeDrawer();
          menuToggle.focus();
        }
      });

      document.addEventListener('click', (e) => {
        if (!mobileDrawer.hidden && !header.contains(e.target)) {
          closeDrawer();
        }
      });
    }

    // Active section highlight (Scroll Spy)
    if ('IntersectionObserver' in window) {
      const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          // Map certifications back to Education nav item or leave Education highlighted cleanly
          const matchId = id === 'certifications' ? 'education' : id === 'snapshot' ? 'home' : id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${matchId}`);
          });
        });
      }, {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0
      });

      sections.forEach((section) => spyObserver.observe(section));
    }
  }

  /* ------------------------------------------------------------------------
     6. GMT+6 DAY / EVENING / NIGHT TIMER & INTERACTIVE TIME SIMULATOR
     ------------------------------------------------------------------------ */
  const MOOD_META = {
    morning: {
      label: 'Morning',
      periodLabel: 'Morning Sky',
      themeColor: '#100B1D',
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>'
    },
    evening: {
      label: 'Evening',
      periodLabel: 'Evening Sky',
      themeColor: '#100B1D',
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>'
    },
    night: {
      label: 'Night',
      periodLabel: 'Night Sky',
      themeColor: '#100B1D',
      icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
    }
  };

  // Shared live sky state read by the particle.js-style starfield canvas
  const SKY_STATE = {
    starOpacity: 1,
    minutes: 0,
    mood: 'night'
  };

  function updateCelestialBodies(totalMinutes) {
    const mins = ((totalMinutes % 1440) + 1440) % 1440;
    const sunEl = document.getElementById('celestial-sun');
    const moonEl = document.getElementById('celestial-moon');
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Sun arc: visible 05:30 (330) -> 20:00 (1200)
    const sunStart = 330;
    const sunEnd = 1200;
    if (sunEl) {
      if (mins >= sunStart && mins <= sunEnd) {
        const t = (mins - sunStart) / (sunEnd - sunStart); // 0..1
        const x = vw * (0.14 + 0.72 * t);
        const arc = Math.sin(t * Math.PI); // 0 at horizon, 1 at noon peak
        const y = vh * (0.78 - 0.56 * arc);
        const fadeEdge = Math.min(t * 7, (1 - t) * 7, 1);
        sunEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(0.9 + 0.14 * (1 - arc)).toFixed(3)})`;
        sunEl.style.opacity = (fadeEdge * 0.88).toFixed(3);
      } else {
        sunEl.style.transform = `translate3d(${(vw * 0.88).toFixed(1)}px, ${(vh * 0.96).toFixed(1)}px, 0) scale(0.84)`;
        sunEl.style.opacity = '0';
      }
    }

    // Moon arc: visible 18:30 (1110) -> midnight -> 06:30 (390)
    const moonDuration = 720; // 12 hours
    let moonMins = -1;
    if (mins >= 1110) {
      moonMins = mins - 1110;
    } else if (mins <= 390) {
      moonMins = mins + (1440 - 1110);
    }

    if (moonEl) {
      if (moonMins >= 0 && moonMins <= moonDuration) {
        const t = moonMins / moonDuration;
        const x = vw * (0.16 + 0.68 * t);
        const arc = Math.sin(t * Math.PI);
        const y = vh * (0.74 - 0.54 * arc);
        const fadeEdge = Math.min(t * 6.5, (1 - t) * 6.5, 1);
        moonEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        moonEl.style.opacity = (fadeEdge * 0.92).toFixed(3);
      } else {
        moonEl.style.transform = `translate3d(${(vw * 0.14).toFixed(1)}px, ${(vh * 0.96).toFixed(1)}px, 0)`;
        moonEl.style.opacity = '0';
      }
    }

    // Smooth starfield visibility synced to day/evening/night arc
    if (mins >= 420 && mins <= 990) {
      // 07:00 – 16:30: delicate daytime star motes behind OG dark sky
      SKY_STATE.starOpacity = 0.28;
    } else if (mins > 990 && mins < 1170) {
      // 16:30 – 19:30: smooth fade-in through sunset
      SKY_STATE.starOpacity = 0.28 + 0.72 * ((mins - 990) / 180);
    } else if (mins > 330 && mins < 420) {
      // 05:30 – 07:00: gentle sunrise fade
      SKY_STATE.starOpacity = 1 - 0.72 * ((mins - 330) / 90);
    } else {
      // Deep night full sparkle
      SKY_STATE.starOpacity = 1;
    }
    SKY_STATE.minutes = mins;
    SKY_STATE.mood = getMoodForMinutes(mins);
  }

  function getDhakaMinutes() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());
      const hour = Number(parts.find((p) => p.type === 'hour').value) % 24;
      const minute = Number(parts.find((p) => p.type === 'minute').value);
      return hour * 60 + minute;
    } catch (_) {
      // Fallback: compute UTC+6 manually
      const now = new Date();
      const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
      return (utcMinutes + 360) % 1440;
    }
  }

  function getMoodForMinutes(totalMinutes) {
    const mins = ((totalMinutes % 1440) + 1440) % 1440;
    const hour = Math.floor(mins / 60);
    if (hour >= 6 && hour < 17) return 'morning';
    if (hour >= 17 && hour < 20) return 'evening';
    return 'night';
  }

  function format24h(totalMinutes) {
    const mins = ((totalMinutes % 1440) + 1440) % 1440;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  function format12h(totalMinutes) {
    const mins = ((totalMinutes % 1440) + 1440) % 1440;
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 || 12;
    return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
  }

  function initTimeMoodSystem() {
    const wrap = document.getElementById('time-control-wrap');
    const toggle = document.getElementById('time-toggle');
    const popover = document.getElementById('time-popover');
    const navIcon = document.getElementById('time-icon');
    const navTime = document.getElementById('nav-time-readout');
    const navMood = document.getElementById('nav-mood-label');
    const modeDot = document.getElementById('time-mode-dot');
    const statusBadge = document.getElementById('time-status-badge');
    const popoverClock = document.getElementById('popover-clock');
    const popoverPeriod = document.getElementById('popover-period');
    const slider = document.getElementById('time-slider');
    const sliderLabel = document.getElementById('slider-hour-label');
    const resetBtn = document.getElementById('time-reset-btn');
    const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    if (!toggle || !popover) return;

    let isLiveMode = true;
    let simulatedMinutes = getDhakaMinutes();
    let lastMood = null;

    function applyState(totalMinutes, announce = false) {
      const mood = getMoodForMinutes(totalMinutes);
      const info = MOOD_META[mood];

      document.documentElement.setAttribute('data-mood', mood);
      if (themeColorMeta) themeColorMeta.setAttribute('content', info.themeColor);
      updateCelestialBodies(totalMinutes);

      if (navIcon) navIcon.innerHTML = info.icon;
      if (navTime) navTime.textContent = format24h(totalMinutes);
      if (navMood) navMood.textContent = info.label;
      if (popoverClock) popoverClock.textContent = format12h(totalMinutes);
      if (popoverPeriod) popoverPeriod.textContent = info.periodLabel;
      if (sliderLabel) sliderLabel.textContent = format24h(totalMinutes);
      if (slider && Number(slider.value) !== totalMinutes) {
        slider.value = String(totalMinutes);
      }

      if (modeDot) modeDot.classList.toggle('is-live', isLiveMode);
      if (statusBadge) {
        statusBadge.textContent = isLiveMode ? 'LIVE' : 'PREVIEW';
        statusBadge.classList.toggle('is-live', isLiveMode);
      }

      presetBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.moodTarget === mood);
      });

      if (announce && lastMood !== mood) {
        showToast(`${info.periodLabel} · ${format24h(totalMinutes)} GMT+6`);
      }
      lastMood = mood;
    }

    function closePopover() {
      toggle.setAttribute('aria-expanded', 'false');
      popover.hidden = true;
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      popover.hidden = isOpen;
    });

    document.addEventListener('click', (e) => {
      if (!popover.hidden && wrap && !wrap.contains(e.target)) {
        closePopover();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) {
        closePopover();
        toggle.focus();
      }
    });

    if (slider) {
      slider.addEventListener('input', () => {
        isLiveMode = false;
        simulatedMinutes = Number(slider.value);
        applyState(simulatedMinutes, false);
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        isLiveMode = false;
        simulatedMinutes = Number(btn.dataset.minutes);
        applyState(simulatedMinutes, true);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        isLiveMode = true;
        simulatedMinutes = getDhakaMinutes();
        applyState(simulatedMinutes, false);
        showToast(`Synced to live GMT+6 (${format24h(simulatedMinutes)})`);
      });
    }

    // Initial live GMT+6 render
    applyState(simulatedMinutes, false);

    // Keep live GMT+6 timer accurate and automatically transition at 06:00, 17:00, 20:00
    window.addEventListener('resize', () => {
      updateCelestialBodies(simulatedMinutes);
    }, { passive: true });

    setInterval(() => {
      if (!isLiveMode) return;
      const nowMinutes = getDhakaMinutes();
      if (nowMinutes !== simulatedMinutes) {
        simulatedMinutes = nowMinutes;
        applyState(simulatedMinutes, false);
      }
    }, 15000);
  }

  /* ------------------------------------------------------------------------
     6B. PARTICLE.JS-STYLE STARFIELD, CONSTELLATION LINES & SHOOTING STARS
     ------------------------------------------------------------------------ */
  function initSkyParticles() {
    const canvas = document.getElementById('sky-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const palette = ['#F7F2FF', '#C8A2FF', '#01CDFE', '#FF71CE', '#E6DBFF'];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let shootingStar = null;
    let nextMeteorAt = performance.now() + 4500;
    let rafId = null;

    function createParticle() {
      const isSparkle = Math.random() < 0.14;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.16,
        r: isSparkle ? 1.8 + Math.random() * 1.1 : 0.7 + Math.random() * 1.35,
        baseAlpha: isSparkle ? 0.85 : 0.35 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.008 + Math.random() * 0.018,
        color: palette[Math.floor(Math.random() * palette.length)],
        sparkle: isSparkle
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(92, Math.max(38, Math.floor((width * height) / 16000)));
      particles = Array.from({ length: targetCount }, createParticle);
    }

    function drawFourPointStar(x, y, size, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - size * 2.4);
      ctx.quadraticCurveTo(x, y, x + size * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y + size * 2.4);
      ctx.quadraticCurveTo(x, y, x - size * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y - size * 2.4);
      ctx.fill();
      ctx.restore();
    }

    function spawnMeteor(now) {
      shootingStar = {
        x: Math.random() * width * 0.75 + width * 0.1,
        y: Math.random() * height * 0.32,
        vx: 5.8 + Math.random() * 3.2,
        vy: 2.3 + Math.random() * 1.4,
        len: 75 + Math.random() * 65,
        life: 0,
        maxLife: 48
      };
      nextMeteorAt = now + 8500 + Math.random() * 9000;
    }

    function renderFrame(now) {
      ctx.clearRect(0, 0, width, height);
      const starBoost = SKY_STATE.starOpacity;
      const linkDist = width < 720 ? 85 : 122;

      // Update & draw subtle constellation links (particles.js aesthetic)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkleSpeed;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Faint connecting lines between close stars
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / linkDist) * 0.13 * starBoost;
            if (alpha > 0.008) {
              ctx.strokeStyle = `rgba(200, 162, 255, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }

        // Subtle pointer constellation link on desktop
        if (pointer.active && !prefersReducedMotion) {
          const pdx = p.x - pointer.x;
          const pdy = p.y - pointer.y;
          const pDist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pDist < 155) {
            const pAlpha = (1 - pDist / 155) * 0.24 * Math.max(starBoost, 0.45);
            ctx.strokeStyle = `rgba(1, 205, 254, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw star dots & sparkle crosses
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const twinkle = prefersReducedMotion ? 1 : 0.62 + 0.38 * Math.sin(p.phase);
        const alpha = Math.min(1, p.baseAlpha * twinkle * starBoost);
        if (alpha <= 0.02) continue;

        if (p.sparkle) {
          drawFourPointStar(p.x, p.y, p.r, p.color, alpha);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Occasional subtle shooting star during Night / Evening
      if (!prefersReducedMotion && starBoost > 0.55) {
        if (!shootingStar && now >= nextMeteorAt) {
          spawnMeteor(now);
        }
        if (shootingStar) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;
          const progress = shootingStar.life / shootingStar.maxLife;
          const fade = Math.sin(progress * Math.PI) * starBoost;
          const mag = Math.hypot(shootingStar.vx, shootingStar.vy);
          const tx = shootingStar.x - (shootingStar.vx / mag) * shootingStar.len;
          const ty = shootingStar.y - (shootingStar.vy / mag) * shootingStar.len;

          const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tx, ty);
          grad.addColorStop(0, `rgba(247, 242, 255, ${(fade * 0.9).toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(1, 205, 254, ${(fade * 0.45).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(1, 205, 254, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
      window.addEventListener('pointermove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        pointer.active = false;
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (prefersReducedMotion) return;
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(renderFrame);
      }
    });

    rafId = requestAnimationFrame(renderFrame);
  }

  /* ------------------------------------------------------------------------
     7. COPY TO CLIPBOARD + TOAST FEEDBACK
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
    }, 2400);
  }

  function initCopyButtons() {
    document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const temp = document.createElement('textarea');
            temp.value = value;
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          showToast(`Copied: ${value}`);
        } catch (_) {
          showToast('Copy unavailable — use the link directly.');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. SUBTLE AMBIENT PARALLAX (Desktop Pointer Only)
     ------------------------------------------------------------------------ */
  function initAmbientParallax() {
    if (prefersReducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let rafPending = false;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetX = nx * 24;
      targetY = ny * 18;

      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--px', `${targetX.toFixed(1)}px`);
          document.documentElement.style.setProperty('--py', `${targetY.toFixed(1)}px`);
          rafPending = false;
        });
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     9. FOOTER UTILITIES
     ------------------------------------------------------------------------ */
  function initFooter() {
    const yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  renderExpertise();
  renderCertifications();
  renderExperience('all');
  initExperienceControls();
  initRevealObserver();
  initCounters();
  initNavigation();
  initTimeMoodSystem();
  initSkyParticles();
  initCopyButtons();
  initAmbientParallax();
  initFooter();
})();
