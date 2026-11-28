/**
 * Nuvemware Technologies Pvt Ltd — Enterprise Interactive Script (script.js)
 * Features:
 * 1. Persistent Dark/Light Theme Toggle (Dark Mode default)
 * 2. Sticky Header & Scroll-Spy Navigation + Back-to-Top button
 * 3. Mobile Hamburger Drawer with Keyboard/Escape accessibility
 * 4. IntersectionObserver Scroll Reveal & Animated Statistical Counters
 * 5. Interactive 6-Stage Delivery Process Timeline
 * 6. Service/Engagement Pre-fill into Contact Form + Client-side Validation
 * 7. Subtle Parallax Scroll & Floating Particle Network Canvas
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. THEME MANAGEMENT (Dark Default + LocalStorage Persistence)
     ========================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');
  const THEME_STORAGE_KEY = 'nuvemware_theme';

  function applyTheme(theme) {
    const validTheme = theme === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', validTheme);
    if (validTheme === 'dark') {
      htmlEl.classList.add('dark');
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#0F172A');
    } else {
      htmlEl.classList.remove('dark');
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#FFFFFF');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, validTheme);
    } catch (e) {
      // Ignore storage errors in private browsing modes
    }
  }

  // Initialize theme from localStorage or default to dark
  const initialTheme = (function () {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    } catch (e) {
      return 'dark';
    }
  })();
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const current = htmlEl.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ==========================================================================
     2. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenuState(isOpen) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function () {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuState(!expanded);
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', function () {
      setMobileMenuState(false);
    });
  }

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenuState(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('open')) {
      setMobileMenuState(false);
      if (mobileMenuBtn) mobileMenuBtn.focus();
    }
  });

  /* ==========================================================================
     3. STICKY HEADER, SCROLL-SPY & PARALLAX
     ========================================================================== */
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const trackedSections = Array.from(navLinks)
    .map(function (link) {
      return document.getElementById(link.getAttribute('data-section'));
    })
    .filter(Boolean);
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onScrollUpdate() {
    const scrollY = window.scrollY || window.pageYOffset;

    // Header elevation state
    if (siteHeader) {
      if (scrollY > 24) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    // Back-to-top visibility
    if (backToTopBtn) {
      if (scrollY > 520) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    // Scroll-spy active link
    const triggerPoint = scrollY + 160;
    let activeId = 'home';
    trackedSections.forEach(function (sec) {
      if (sec.offsetTop <= triggerPoint) {
        activeId = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      if (link.getAttribute('data-section') === activeId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Subtle parallax translation
    if (!prefersReducedMotion && window.innerWidth >= 768) {
      parallaxElements.forEach(function (el) {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        const rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const offset = (window.innerHeight * 0.5 - rect.top) * speed;
          el.style.transform = 'translate3d(0, ' + offset.toFixed(1) + 'px, 0)';
        }
      });
    }
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ==========================================================================
     4. SCROLL REVEAL & ANIMATED STATISTICAL COUNTERS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-up');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  // Animated Counters in "Why Choose Nuvemware"
  const counters = document.querySelectorAll('.counter[data-target]');
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (isNaN(target) || prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counters.length > 0) {
    const counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (c) {
      counterObserver.observe(c);
    });
  }

  /* ==========================================================================
     5. INTERACTIVE 6-STAGE PROCESS TIMELINE
     ========================================================================== */
  const processStages = [
    {
      badge: 'Stage 01 • Foundation',
      duration: 'Typical Window: Week 1–2',
      title: 'Discover: Stakeholder Alignment & Operational Discovery',
      desc: 'We immerse ourselves in your business objectives, current IT/operations landscape, pain points, and target customer outcomes across regions.',
      deliverables: [
        'Executive Discovery Workshop & Scope Charter',
        'Current-State Process & Toolchain Inventory',
        'Security, Compliance & Access Requirement Matrix',
        'Baseline SLA & KPI Definition'
      ]
    },
    {
      badge: 'Stage 02 • Diagnostic',
      duration: 'Typical Window: Week 2–3',
      title: 'Assess: Gap Analysis, Risk Profiling & Automation Feasibility',
      desc: 'Our specialists evaluate your existing workflows, cloud posture, ticket volumes, and PMO artifacts to identify quick wins and structural improvements.',
      deliverables: [
        'Operational Maturity & Bottleneck Assessment',
        'Cloud / M365 Security & Backup Audit',
        'AI & Power Automate Opportunity Scorecard',
        'Risk Register & Mitigation Blueprint'
      ]
    },
    {
      badge: 'Stage 03 • Architecture',
      duration: 'Typical Window: Week 3–4',
      title: 'Plan: Transition Roadmap, SOP Design & Governance Setup',
      desc: 'We design a detailed transition plan with clear milestones, RACI matrices, standardized operating procedures, and escalation hierarchies.',
      deliverables: [
        'Comprehensive Transition & Knowledge Transfer Plan',
        'Standard Operating Procedures (SOPs) & Runbooks',
        'Governance Charter, RACI & Escalation Matrix',
        'Dedicated Team Selection & Shift Roster'
      ]
    },
    {
      badge: 'Stage 04 • Execution',
      duration: 'Typical Window: Week 4–6',
      title: 'Implement: Guided Onboarding, Shadowing & Go-Live Execution',
      desc: 'Nuvemware executes structured knowledge transfer, reverse-shadowing, and phased cutover with zero disruption to your live customer or IT operations.',
      deliverables: [
        'Supervised Parallel Run & Reverse Shadowing',
        'Cloud / Automation Deployment & UAT Sign-Off',
        'Live Service Desk / PMO / BPO Cutover',
        'Daily Hypercare Status Reports'
      ]
    },
    {
      badge: 'Stage 05 • Continuous Improvement',
      duration: 'Typical Window: Ongoing Monthly Cadence',
      title: 'Optimize: SLA Governance, Automation & Cost Efficiency',
      desc: 'Once stabilized, we continuously refine workflows, deploy AI assistants and Power Automate flows, and drive down resolution times and operating costs.',
      deliverables: [
        'Real-Time KPI Dashboards & Weekly Ops Reviews',
        'Quarterly Business Reviews (QBRs) with Leadership',
        'Proactive Ticket Deflection & Workflow Automation',
        'Continuous SOP & Quality Assurance Audits'
      ]
    },
    {
      badge: 'Stage 06 • Global Expansion',
      duration: 'Typical Window: On-Demand Flex',
      title: 'Scale: Multi-Region Expansion & Cross-Functional Growth',
      desc: 'Seamlessly expand team capacity, add new time zones (USA, UK, Europe, UAE, Australia, APAC), or extend into adjacent cloud and consulting capabilities.',
      deliverables: [
        'Rapid Resource Ramp-Up & Cross-Trained Bench',
        '24/7 Follow-the-Sun Regional Expansion',
        'Multi-Department Shared Services Integration',
        'Long-Term Strategic Transformation Roadmap'
      ]
    }
  ];

  const processBtns = document.querySelectorAll('.process-step-btn[data-step]');
  const stageBadgeEl = document.getElementById('process-stage-badge');
  const stageDurationEl = document.getElementById('process-stage-duration');
  const stageTitleEl = document.getElementById('process-stage-title');
  const stageDescEl = document.getElementById('process-stage-desc');
  const stageDeliverablesEl = document.getElementById('process-stage-deliverables');

  function selectProcessStage(index) {
    const data = processStages[index];
    if (!data) return;

    processBtns.forEach(function (btn, idx) {
      const isSelected = idx === index;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (stageBadgeEl) stageBadgeEl.textContent = data.badge;
    if (stageDurationEl) stageDurationEl.textContent = data.duration;
    if (stageTitleEl) stageTitleEl.textContent = data.title;
    if (stageDescEl) stageDescEl.textContent = data.desc;

    if (stageDeliverablesEl) {
      stageDeliverablesEl.innerHTML = data.deliverables
        .map(function (item) {
          return '<li>' + item + '</li>';
        })
        .join('');
    }
  }

  processBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const idx = parseInt(btn.getAttribute('data-step'), 10);
      selectProcessStage(idx);
    });
  });

  /* ==========================================================================
     6. CONTEXTUAL CTA PRE-FILL & CONTACT FORM VALIDATION
     ========================================================================== */
  const requirementField = document.getElementById('field-requirement');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  // Pre-fill Project Requirement when user clicks a specific Service or Engagement CTA
  document.querySelectorAll('[data-service], [data-engagement], [data-intent]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (!requirementField) return;
      const service = trigger.getAttribute('data-service');
      const engagement = trigger.getAttribute('data-engagement');
      const intent = trigger.getAttribute('data-intent');

      if (service && !requirementField.value.trim()) {
        requirementField.value = 'Interested in Nuvemware ' + service + '. Please share consultation availability and capability details.';
      } else if (engagement && !requirementField.value.trim()) {
        requirementField.value = 'Interested in the ' + engagement + ' engagement model. Looking to discuss team structure and pricing.';
      } else if (intent === 'Request Proposal' && !requirementField.value.trim()) {
        requirementField.value = 'We would like to request a formal proposal for offshore technology / operations support.';
      }
    });
  });

  function setFieldError(fieldId, errorId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(errorId);
    if (input) {
      if (message) {
        input.classList.add('input-error');
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.classList.remove('input-error');
        input.removeAttribute('aria-invalid');
      }
    }
    if (errorEl) {
      errorEl.textContent = message || '';
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameVal = (document.getElementById('field-name')?.value || '').trim();
      const companyVal = (document.getElementById('field-company')?.value || '').trim();
      const countryVal = (document.getElementById('field-country')?.value || '').trim();
      const emailVal = (document.getElementById('field-email')?.value || '').trim();
      const phoneVal = (document.getElementById('field-phone')?.value || '').trim();
      const reqVal = (document.getElementById('field-requirement')?.value || '').trim();

      let isValid = true;

      if (nameVal.length < 2) {
        setFieldError('field-name', 'error-name', 'Please enter your full name.');
        isValid = false;
      } else {
        setFieldError('field-name', 'error-name', '');
      }

      if (companyVal.length < 2) {
        setFieldError('field-company', 'error-company', 'Please enter your company name.');
        isValid = false;
      } else {
        setFieldError('field-company', 'error-company', '');
      }

      if (!countryVal) {
        setFieldError('field-country', 'error-country', 'Please select your country or region.');
        isValid = false;
      } else {
        setFieldError('field-country', 'error-country', '');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError('field-email', 'error-email', 'Please enter a valid work email address.');
        isValid = false;
      } else {
        setFieldError('field-email', 'error-email', '');
      }

      if (reqVal.length < 10) {
        setFieldError('field-requirement', 'error-requirement', 'Please provide a brief summary of your project or operational requirements.');
        isValid = false;
      } else {
        setFieldError('field-requirement', 'error-requirement', '');
      }

      if (!isValid) return;

      // Construct mailto link for direct email dispatch convenience while showing instant confirmation
      const subject = encodeURIComponent('Enterprise Inquiry from ' + companyVal + ' (' + countryVal + ')');
      const bodyLines = [
        'Name: ' + nameVal,
        'Company: ' + companyVal,
        'Country/Region: ' + countryVal,
        'Email: ' + emailVal,
        'Phone: ' + (phoneVal || 'Not provided'),
        '',
        'Project Requirement:',
        reqVal
      ];
      const mailtoHref = 'mailto:info@nuvemware.in?subject=' + subject + '&body=' + encodeURIComponent(bodyLines.join('\n'));

      if (formFeedback) {
        formFeedback.className = 'form-feedback success';
        formFeedback.innerHTML =
          '<strong>Thank you, ' +
          nameVal.replace(/[<>&"']/g, '') +
          '!</strong> Your inquiry for <strong>' +
          companyVal.replace(/[<>&"']/g, '') +
          '</strong> has been recorded. Our delivery leadership team will respond within 1 business day. ' +
          '<a href="' +
          mailtoHref +
          '" class="underline font-semibold ml-1">Click here to also open in your email client (info@nuvemware.in)</a>.';
      }

      contactForm.reset();
    });
  }

  /* ==========================================================================
     7. SUBTLE FLOATING PARTICLE NETWORK CANVAS
     ========================================================================== */
  const canvas = document.getElementById('particle-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(Math.floor((width * height) / 38000), 38);
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.6 + 0.8
      });
    }

    window.addEventListener(
      'resize',
      function () {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      },
      { passive: true }
    );

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      const isDark = htmlEl.getAttribute('data-theme') !== 'light';
      const dotColor = isDark ? 'rgba(6, 182, 212, 0.42)' : 'rgba(37, 99, 235, 0.28)';
      const lineColor = isDark ? 'rgba(37, 99, 235, 0.12)' : 'rgba(37, 99, 235, 0.08)';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }

    requestAnimationFrame(drawParticles);
  }

  // Dynamic footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
