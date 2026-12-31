/* ==========================================================================
   KGP CHAIN'27 — Interactive Application Logic
   Pure Vanilla JS (ES6+) · Zero dependencies
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.EVENT_DATA;
  const STORAGE = {
    theme: 'kgp-chain-theme',
    savedSessions: 'kgp-chain-saved-sessions',
    registrations: 'kgp-chain-registrations'
  };

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    activeDay: 'day1',
    scheduleFilter: 'all',
    activityFilter: 'all',
    savedSessions: loadJSON(STORAGE.savedSessions, []),
    registrations: loadJSON(STORAGE.registrations, [])
  };

  /* ---------- Utilities ---------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode failures gracefully
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, '0');
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function generateHash(seed) {
    let h1 = 0xdeadbeef ^ seed.length;
    let h2 = 0x41c6ce57 ^ seed.length;
    for (let i = 0; i < seed.length; i++) {
      const ch = seed.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    const part = (n) => (n >>> 0).toString(16).padStart(8, '0');
    return `0x${part(h1)}${part(h2)}${part(h1 ^ h2)}${part(h2 ^ 0x9e3779b9)}`;
  }

  function generateTicketId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    return `KBS-2027-${code}`;
  }

  /* ---------- Preloader ---------- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const bar = document.getElementById('preloaderProgress');
    const status = document.getElementById('preloaderStatus');
    if (!preloader) return;

    if (prefersReducedMotion) {
      preloader.remove();
      return;
    }

    requestAnimationFrame(() => {
      if (bar) bar.style.width = '68%';
    });

    setTimeout(() => {
      if (bar) bar.style.width = '100%';
      if (status) status.textContent = 'NODE VERIFIED · READY';
    }, 320);

    setTimeout(() => {
      preloader.classList.add('is-done');
      setTimeout(() => preloader.remove(), 480);
    }, 680);
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      if (metaTheme) {
        metaTheme.setAttribute('content', theme === 'light' ? '#F6F5F0' : '#08090D');
      }
      if (toggle) {
        const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        toggle.setAttribute('aria-label', nextLabel);
        toggle.setAttribute('title', nextLabel);
      }
    };

    applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

    if (toggle) {
      toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try {
          localStorage.setItem(STORAGE.theme, next);
        } catch {
          // ignore
        }
        showToast(next === 'light' ? 'Light theme activated' : 'Dark theme activated');
      });
    }
  }

  /* ---------- Navbar, Scroll Progress, Scrollspy & Mobile Drawer ---------- */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));

    const updateScrollUI = () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('is-scrolled', y > 24);
      if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
        scrollProgress.style.width = `${pct}%`;
      }
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    // Active section scrollspy
    const sections = ['about', 'schedule', 'speakers', 'activities', 'faq', 'register']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
              });
            }
          });
        },
        { rootMargin: '-42% 0px -50% 0px' }
      );
      sections.forEach((sec) => spy.observe(sec));
    }

    // Mobile drawer controls
    const setDrawerOpen = (open) => {
      if (!mobileToggle || !mobileDrawer) return;
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      mobileDrawer.hidden = !open;
      document.body.classList.toggle('is-locked', open);
    };

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!isOpen);
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawerOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileToggle.getAttribute('aria-expanded') === 'true') {
          setDrawerOpen(false);
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 820 && !mobileDrawer.hidden) {
          setDrawerOpen(false);
        }
      });
    }
  }

  /* ---------- Interactive Hero Cryptographic Node Canvas ---------- */
  function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    const mouse = { x: -9999, y: -9999 };
    let rafId = null;

    const getPalette = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return {
        node: isLight ? 'rgba(15, 107, 69, 0.42)' : 'rgba(198, 241, 53, 0.5)',
        line: isLight ? 'rgba(17, 19, 24, 0.11)' : 'rgba(244, 243, 238, 0.085)',
        accentLine: isLight ? 'rgba(15, 107, 69, 0.35)' : 'rgba(198, 241, 53, 0.32)'
      };
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : Math.min(48, Math.floor((width * height) / 26000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 2 + 1.4
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const colors = getPalette();
      const maxDist = 148;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = colors.line;
            ctx.globalAlpha = 1 - dist / maxDist;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Mouse constellation link
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 185) {
          ctx.beginPath();
          ctx.strokeStyle = colors.accentLine;
          ctx.globalAlpha = 1 - mdist / 185;
          ctx.lineWidth = 1.2;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.fillStyle = colors.node;
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    const hero = canvas.parentElement;
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    // Pause canvas animation when hero is scrolled out of view
    if ('IntersectionObserver' in window) {
      const visObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          if (!rafId) rafId = requestAnimationFrame(draw);
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      });
      visObserver.observe(hero);
    }

    window.addEventListener('resize', resize);
    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ---------- Live Countdown Timer ---------- */
  function initCountdown() {
    const daysEl = document.getElementById('cdDays');
    const hoursEl = document.getElementById('cdHours');
    const minsEl = document.getElementById('cdMinutes');
    const secsEl = document.getElementById('cdSeconds');
    const labelEl = document.getElementById('countdownTargetLabel');
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const target = new Date(DATA.eventDateISO).getTime();

    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        if (labelEl) labelEl.textContent = 'EVENT LIVE NOW';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);
    };

    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Scroll Reveal Animations ---------- */
  function initScrollReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Helper: Pre-select Event & Scroll to Registration ---------- */
  function goToRegistration(trackValue) {
    const select = document.getElementById('selectedEvent');
    const regSection = document.getElementById('register');
    const formEl = document.getElementById('registrationForm');
    const confirmEl = document.getElementById('confirmationPass');

    if (formEl && confirmEl && formEl.hidden) {
      formEl.hidden = false;
      confirmEl.hidden = true;
    }

    if (select && trackValue) {
      select.value = trackValue;
      select.dispatchEvent(new Event('change'));
    }

    if (regSection) {
      regSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => {
        const nameInput = document.getElementById('fullName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 550);
    }

    if (trackValue) {
      showToast(`Selected: ${trackValue}`);
    }
  }

  /* ---------- Schedule Rendering, Filtering & Bookmarking ---------- */
  function updateSavedCount() {
    const pill = document.getElementById('savedCountPill');
    const text = document.getElementById('savedCountText');
    if (!pill || !text) return;
    const count = state.savedSessions.length;
    pill.hidden = count === 0;
    text.textContent = `${count} saved`;
  }

  function renderSchedule() {
    const container = document.getElementById('scheduleTimeline');
    if (!container) return;

    const list = DATA.schedule[state.activeDay] || [];
    const filtered = state.scheduleFilter === 'all'
      ? list
      : list.filter((item) => item.type === state.scheduleFilter);

    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty-state">
          <p class="mono">No ${escapeHTML(state.scheduleFilter)} sessions scheduled on this day. Try another filter or switch days.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const isSaved = state.savedSessions.includes(item.id);
        return `
          <article class="session-row">
            <div class="session-time mono">
              <strong>${escapeHTML(item.time)}</strong>
              <span>– ${escapeHTML(item.end)} IST</span>
            </div>
            <div class="session-body">
              <div class="session-badges">
                <span class="tag tag--${escapeHTML(item.type)}">${escapeHTML(item.typeLabel)}</span>
                <span class="session-meta-inline mono">${escapeHTML(item.venue)}</span>
              </div>
              <h3>${escapeHTML(item.title)}</h3>
              <p>${escapeHTML(item.description)}</p>
              <span class="session-speaker">Hosted by ${escapeHTML(item.speaker)}</span>
            </div>
            <div class="session-actions">
              <button
                type="button"
                class="bookmark-btn ${isSaved ? 'is-saved' : ''}"
                data-bookmark="${escapeHTML(item.id)}"
                aria-label="${isSaved ? 'Remove bookmark for' : 'Bookmark'} ${escapeHTML(item.title)}"
                title="${isSaved ? 'Saved' : 'Save session'}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
              <button
                type="button"
                class="session-register-btn"
                data-select-track="${escapeHTML(item.trackValue)}"
              >
                Register →
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('[data-bookmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bookmark');
        const idx = state.savedSessions.indexOf(id);
        if (idx >= 0) {
          state.savedSessions.splice(idx, 1);
          showToast('Removed from saved sessions');
        } else {
          state.savedSessions.push(id);
          showToast('Session bookmarked to your schedule');
        }
        saveJSON(STORAGE.savedSessions, state.savedSessions);
        updateSavedCount();
        renderSchedule();
      });
    });

    container.querySelectorAll('[data-select-track]').forEach((btn) => {
      btn.addEventListener('click', () => goToRegistration(btn.getAttribute('data-select-track')));
    });
  }

  function initScheduleControls() {
    const dayTabs = document.querySelectorAll('.day-tab');
    const filterPills = document.querySelectorAll('[data-filter]');

    dayTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeDay = tab.getAttribute('data-day');
        dayTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderSchedule();
      });
    });

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.scheduleFilter = pill.getAttribute('data-filter');
        filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderSchedule();
      });
    });

    updateSavedCount();
    renderSchedule();
  }

  /* ---------- Speakers Grid & Bio Modal ---------- */
  function initSpeakers() {
    const grid = document.getElementById('speakersGrid');
    const modal = document.getElementById('speakerModal');
    const modalBody = document.getElementById('speakerModalBody');
    if (!grid) return;

    grid.innerHTML = DATA.speakers
      .map(
        (sp) => `
        <button type="button" class="speaker-card reveal is-visible" data-speaker-id="${escapeHTML(sp.id)}">
          <div class="speaker-card__media">
            <img src="${escapeHTML(sp.image)}" alt="Portrait of ${escapeHTML(sp.name)}" loading="lazy" width="480" height="480" />
            <span class="speaker-card__tag mono">${escapeHTML(sp.tag)}</span>
          </div>
          <div class="speaker-card__body">
            <h3>${escapeHTML(sp.name)}</h3>
            <p class="speaker-card__role">${escapeHTML(sp.role)}</p>
            <p class="speaker-card__org mono">${escapeHTML(sp.org)}</p>
            <div class="speaker-card__talk">
              <span>${escapeHTML(sp.talk)}</span>
              <span aria-hidden="true">↗</span>
            </div>
          </div>
        </button>
      `
      )
      .join('');

    const closeModal = () => {
      if (!modal) return;
      modal.hidden = true;
      document.body.classList.remove('is-locked');
    };

    const openModal = (speaker) => {
      if (!modal || !modalBody) return;
      modalBody.innerHTML = `
        <div class="modal-speaker__head">
          <img src="${escapeHTML(speaker.image)}" alt="${escapeHTML(speaker.name)}" />
          <div>
            <h3 id="modalSpeakerName">${escapeHTML(speaker.name)}</h3>
            <p>${escapeHTML(speaker.role)} · <span class="accent-text">${escapeHTML(speaker.org)}</span></p>
          </div>
        </div>
        <div class="modal-speaker__meta">
          <span class="mono">FEATURED SESSION</span>
          <strong>${escapeHTML(speaker.talk)}</strong>
          <small class="mono">${escapeHTML(speaker.sessionSlot)}</small>
        </div>
        <p class="modal-speaker__bio">${escapeHTML(speaker.bio)}</p>
        <div class="modal-speaker__actions">
          <button type="button" class="btn btn--primary" id="modalRegisterBtn">
            Register for this Session
          </button>
          <button type="button" class="btn btn--secondary" data-close-modal>
            Close
          </button>
        </div>
      `;

      modal.hidden = false;
      document.body.classList.add('is-locked');

      const regBtn = document.getElementById('modalRegisterBtn');
      if (regBtn) {
        regBtn.addEventListener('click', () => {
          closeModal();
          goToRegistration(speaker.trackValue);
        });
      }

      modalBody.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', closeModal);
      });
    };

    grid.querySelectorAll('[data-speaker-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const sp = DATA.speakers.find((s) => s.id === card.getAttribute('data-speaker-id'));
        if (sp) openModal(sp);
      });
    });

    if (modal) {
      modal.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', closeModal);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
      });
    }
  }

  /* ---------- Activities Grid & Filtering ---------- */
  function renderActivities() {
    const grid = document.getElementById('activitiesGrid');
    if (!grid) return;

    const list = state.activityFilter === 'all'
      ? DATA.activities
      : DATA.activities.filter((a) => a.category === state.activityFilter);

    grid.innerHTML = list
      .map(
        (act) => `
        <article class="activity-card">
          <div class="activity-card__top">
            <span class="tag tag--${escapeHTML(act.category)}">${escapeHTML(act.categoryLabel)}</span>
            <span class="activity-card__prize mono">${escapeHTML(act.prize)}</span>
          </div>
          <h3>${escapeHTML(act.title)}</h3>
          <p>${escapeHTML(act.description)}</p>
          <div class="activity-card__meta mono">
            <span>${escapeHTML(act.duration)}</span>
            <span>${escapeHTML(act.level)}</span>
          </div>
          <button type="button" class="activity-card__cta" data-activity-track="${escapeHTML(act.trackValue)}">
            <span>Register for this track</span>
            <span aria-hidden="true">→</span>
          </button>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-activity-track]').forEach((btn) => {
      btn.addEventListener('click', () => goToRegistration(btn.getAttribute('data-activity-track')));
    });
  }

  function initActivities() {
    const pills = document.querySelectorAll('[data-activity-filter]');
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.activityFilter = pill.getAttribute('data-activity-filter');
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));
        renderActivities();
      });
    });
    renderActivities();
  }

  /* ---------- FAQ Accordion ---------- */
  function initFAQ() {
    const list = document.getElementById('faqList');
    if (!list) return;

    list.innerHTML = DATA.faqs
      .map(
        (item, index) => `
        <div class="faq-item ${index === 0 ? 'is-open' : ''}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${index === 0 ? 'true' : 'false'}"
            aria-controls="faq-panel-${index}"
            id="faq-trigger-${index}"
          >
            <span>${escapeHTML(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
            </span>
          </button>
          <div
            class="faq-panel"
            id="faq-panel-${index}"
            role="region"
            aria-labelledby="faq-trigger-${index}"
          >
            <div class="faq-panel__inner">
              <p>${escapeHTML(item.a)}</p>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    list.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const willOpen = !item.classList.contains('is-open');

        // Keep accordion crisp by closing sibling items
        list.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
          openItem.classList.remove('is-open');
          const t = openItem.querySelector('.faq-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });

        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ---------- Registration Form Validation & Digital Pass ---------- */
  function initRegistrationForm() {
    const form = document.getElementById('registrationForm');
    const confirmPass = document.getElementById('confirmationPass');
    const teamField = document.getElementById('teamField');
    const teamInput = document.getElementById('teamName');
    const seatCountText = document.getElementById('seatCountText');
    const seatMeterFill = document.getElementById('seatMeterFill');
    const copyTicketBtn = document.getElementById('copyTicketBtn');
    const registerAnotherBtn = document.getElementById('registerAnotherBtn');

    if (!form || !confirmPass) return;

    const updateSeatMeter = () => {
      const count = DATA.baseRegisteredCount + state.registrations.length;
      const clamped = Math.min(count, DATA.totalCapacity);
      if (seatCountText) {
        seatCountText.textContent = `${clamped.toLocaleString()} / ${DATA.totalCapacity.toLocaleString()}`;
      }
      if (seatMeterFill) {
        seatMeterFill.style.width = `${((clamped / DATA.totalCapacity) * 100).toFixed(1)}%`;
      }
    };

    updateSeatMeter();

    // Conditional team name field
    const modeInputs = form.querySelectorAll('input[name="mode"]');
    const syncTeamField = () => {
      const checked = form.querySelector('input[name="mode"]:checked');
      const isTeam = checked && checked.value === 'Team';
      if (teamField) teamField.hidden = !isTeam;
      if (!isTeam && teamInput) {
        clearError('teamName');
      }
    };
    modeInputs.forEach((input) => input.addEventListener('change', syncTeamField));
    syncTeamField();

    const setError = (id, message) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(`${id}Error`);
      if (input) {
        input.setAttribute('aria-invalid', 'true');
        const field = input.closest('.field');
        if (field) field.classList.add('has-error');
      }
      if (errEl) errEl.textContent = message;
      return false;
    };

    const clearError = (id) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(`${id}Error`);
      if (input) {
        input.removeAttribute('aria-invalid');
        const field = input.closest('.field');
        if (field) field.classList.remove('has-error');
      }
      if (errEl) errEl.textContent = '';
      return true;
    };

    const validators = {
      fullName: () => {
        const val = document.getElementById('fullName').value.trim();
        if (!val) return setError('fullName', 'Please enter your full name.');
        if (val.length < 2) return setError('fullName', 'Name must be at least 2 characters.');
        if (!/^[a-zA-Z\s.'-]+$/.test(val)) {
          return setError('fullName', 'Please use letters and standard punctuation only.');
        }
        return clearError('fullName');
      },
      email: () => {
        const val = document.getElementById('email').value.trim();
        if (!val) return setError('email', 'Email address is required.');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
          return setError('email', 'Please enter a valid email address.');
        }
        return clearError('email');
      },
      phone: () => {
        const val = document.getElementById('phone').value.trim();
        const digits = val.replace(/\D/g, '');
        if (!val) return setError('phone', 'Phone number is required.');
        if (digits.length < 10 || digits.length > 15) {
          return setError('phone', 'Enter a valid 10–15 digit phone number.');
        }
        return clearError('phone');
      },
      institution: () => {
        const val = document.getElementById('institution').value.trim();
        if (!val) return setError('institution', 'Please enter your college or organization.');
        if (val.length < 2) return setError('institution', 'Please enter a valid name.');
        return clearError('institution');
      },
      selectedEvent: () => {
        const val = document.getElementById('selectedEvent').value;
        if (!val) return setError('selectedEvent', 'Please select an event or track.');
        return clearError('selectedEvent');
      },
      teamName: () => {
        const checked = form.querySelector('input[name="mode"]:checked');
        if (!checked || checked.value !== 'Team') return clearError('teamName');
        const val = teamInput.value.trim();
        if (!val) return setError('teamName', 'Please enter your team name.');
        if (val.length < 2) return setError('teamName', 'Team name must be at least 2 characters.');
        return clearError('teamName');
      },
      terms: () => {
        const checked = document.getElementById('terms').checked;
        if (!checked) return setError('terms', 'Please agree to the Code of Conduct to register.');
        return clearError('terms');
      }
    };

    // Real-time blur & input validation
    Object.keys(validators).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', () => validators[id]());
      el.addEventListener('input', () => {
        if (el.getAttribute('aria-invalid') === 'true') validators[id]();
      });
      el.addEventListener('change', () => validators[id]());
    });

    const showConfirmation = (record) => {
      document.getElementById('ticketId').textContent = record.ticketId;
      document.getElementById('confirmName').textContent = record.fullName;
      document.getElementById('confirmEmail').textContent = record.email;
      document.getElementById('confirmEvent').textContent = record.selectedEvent;
      document.getElementById('confirmMeta').textContent =
        record.mode === 'Team'
          ? `${record.experience} · Team "${record.teamName}"`
          : `${record.experience} · Solo`;
      const hashEl = document.getElementById('confirmHash');
      if (hashEl) {
        hashEl.textContent = `${record.txHash.slice(0, 12)}…${record.txHash.slice(-8)}`;
      }

      form.hidden = true;
      confirmPass.hidden = false;
      confirmPass.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const results = Object.keys(validators).map((k) => validators[k]());
      if (results.includes(false)) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        showToast('Please fix the highlighted fields');
        return;
      }

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const institution = document.getElementById('institution').value.trim();
      const selectedEvent = document.getElementById('selectedEvent').value;
      const experience = form.querySelector('input[name="experience"]:checked').value;
      const mode = form.querySelector('input[name="mode"]:checked').value;
      const teamName = mode === 'Team' ? teamInput.value.trim() : '';

      const record = {
        ticketId: generateTicketId(),
        fullName,
        email,
        phone,
        institution,
        selectedEvent,
        experience,
        mode,
        teamName,
        submittedAt: new Date().toISOString(),
        txHash: generateHash(`${fullName}|${email}|${selectedEvent}|${Date.now()}`)
      };

      state.registrations.push(record);
      saveJSON(STORAGE.registrations, state.registrations);
      updateSeatMeter();
      showConfirmation(record);
      showToast('Registration confirmed! Pass generated.');
    });

    if (copyTicketBtn) {
      copyTicketBtn.addEventListener('click', async () => {
        const idText = document.getElementById('ticketId').textContent;
        try {
          await navigator.clipboard.writeText(idText);
          showToast(`Copied Ticket ID: ${idText}`);
        } catch {
          showToast(`Ticket ID: ${idText}`);
        }
      });
    }

    if (registerAnotherBtn) {
      registerAnotherBtn.addEventListener('click', () => {
        form.reset();
        syncTeamField();
        Object.keys(validators).forEach((k) => clearError(k));
        confirmPass.hidden = true;
        form.hidden = false;
        document.getElementById('fullName').focus();
      });
    }
  }

  /* ---------- Calendar Invite (.ics) Download ---------- */
  function downloadICS() {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kharagpur Blockchain Society//KGP CHAIN 27//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:kgp-chain-2027@kgpchain.in',
      'DTSTAMP:20261231T080000Z',
      'DTSTART:20270320T033000Z',
      'DTEND:20270322T133000Z',
      "SUMMARY:KGP CHAIN'27 — Kharagpur Blockchain Society Symposium",
      'LOCATION:Kalidas Auditorium & Nalanda Complex\\, IIT Kharagpur\\, West Bengal 721302',
      'DESCRIPTION:Three days of zero-knowledge cryptography\\, smart contract security\\, distributed systems\\, and a 36-hour campus buildathon.',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'KGP-CHAIN-2027.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Calendar invite downloaded (.ics)');
  }

  function initCalendarButtons() {
    ['downloadIcsHero', 'downloadIcsConfirm'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', downloadICS);
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initTheme();
    initNavigation();
    initHeroCanvas();
    initCountdown();
    initScrollReveals();
    initScheduleControls();
    initSpeakers();
    initActivities();
    initFAQ();
    initRegistrationForm();
    initCalendarButtons();
  });
})();
